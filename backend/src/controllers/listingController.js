const listingModel = require('../models/listingModel');

const parseBool = (val) => val === true || String(val) === 'true' || val === 1 || val === '1';

const normalizeImageUrls = (rawUrls) => {
  if (!rawUrls) return [];
  let urls = [];
  if (typeof rawUrls === 'string') {
    try {
      const parsed = JSON.parse(rawUrls);
      urls = Array.isArray(parsed) ? parsed : [rawUrls];
    } catch (e) {
      urls = [rawUrls];
    }
  } else if (Array.isArray(rawUrls)) {
    urls = rawUrls;
  }
  // Filter out empty entries and oversized base64 data URIs (VARCHAR(255) limit)
  return urls
    .map((u) => (typeof u === 'string' ? u.trim() : ''))
    .filter((u) => u && !u.startsWith('data:') && u.length <= 255);
};

/**
 * @route   POST /api/listings
 * @desc    Create a new property listing with photo upload support
 * @access  Private (Owner, Admin)
 */
const createListing = async (req, res, next) => {
  try {
    const ownerId = req.user.id;
    let imageUrls = [];

    // 1. If files uploaded via Multer
    if (req.files && req.files.length > 0) {
      const baseUrl = `${req.protocol}://${req.get('host')}`;
      imageUrls = req.files.map(file => `${baseUrl}/uploads/listings/${file.filename}`);
    }

    // 2. If imageUrls array provided in body (relative /images/... or http(s)://...)
    if (req.body.imageUrls) {
      imageUrls = [...imageUrls, ...normalizeImageUrls(req.body.imageUrls)];
    }

    // Parse tenantType if stringified in multipart form-data
    let tenantType = req.body.tenantType || ['bachelor'];
    if (typeof tenantType === 'string') {
      try {
        tenantType = JSON.parse(tenantType);
      } catch (e) {
        tenantType = [tenantType];
      }
    }

    const listingData = {
      ownerId,
      title: req.body.title,
      area: req.body.area,
      address: req.body.address,
      rent: Number(req.body.rent),
      serviceCharge: Number(req.body.serviceCharge || req.body.service_charge || 0),
      depositMonths: Number(req.body.depositMonths || req.body.deposit_months || 2),
      bedrooms: Number(req.body.bedrooms || 1),
      bathrooms: Number(req.body.bathrooms || 1),
      sizeSqft: Number(req.body.sizeSqft || req.body.size || 500),
      furnished: req.body.furnished || 'Unfurnished',
      hasWifi: parseBool(req.body.hasWifi),
      hasGas: parseBool(req.body.hasGas),
      hasLift: parseBool(req.body.hasLift),
      hasGenerator: parseBool(req.body.hasGenerator),
      tenantType,
      genderAllowed: req.body.genderAllowed || 'any',
      description: req.body.description || ''
    };

    const newListingId = await listingModel.createListing(listingData, imageUrls);
    const createdListing = await listingModel.getListingById(newListingId);

    res.status(201).json({
      success: true,
      message: 'Property listing published successfully!',
      listing: createdListing
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/listings/my-listings
 * @desc    Get all listings published by currently authenticated property owner
 * @access  Private (Owner, Admin)
 */
const getMyListings = async (req, res, next) => {
  try {
    const ownerId = req.user.id;
    const listings = await listingModel.getListingsByOwner(ownerId);

    res.status(200).json({
      success: true,
      count: listings.length,
      listings
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/listings/:id
 * @desc    Get single listing by ID with full details & owner specs
 * @access  Public
 */
const getListingById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const listing = await listingModel.getListingById(id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: `Property listing with ID ${id} not found.`
      });
    }

    res.status(200).json({
      success: true,
      listing
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/listings/:id
 * @desc    Update listing details (Owner can update own listing; Admin can update any)
 * @access  Private (Owner, Admin)
 */
const updateListing = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await listingModel.getListingById(id);

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: `Property listing with ID ${id} not found.`
      });
    }

    // Permission check: owner must own the listing or user is admin
    if (existing.ownerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You do not have permission to edit this listing.'
      });
    }

    let imageUrls = null;
    const uploadedUrls = (req.files && req.files.length > 0)
      ? req.files.map(file => `${req.protocol}://${req.get('host')}/uploads/listings/${file.filename}`)
      : [];
    const existingUrls = req.body.imageUrls ? normalizeImageUrls(req.body.imageUrls) : null;

    if (uploadedUrls.length > 0 || existingUrls !== null) {
      const combined = [...(existingUrls || []), ...uploadedUrls];
      if (combined.length > 0) imageUrls = combined;
    }

    // Build update fields object
    const updateFields = {};
    if (req.body.title !== undefined) updateFields.title = req.body.title;
    if (req.body.area !== undefined) updateFields.area = req.body.area;
    if (req.body.address !== undefined) updateFields.address = req.body.address;
    if (req.body.rent !== undefined) updateFields.rent = Number(req.body.rent);
    if (req.body.serviceCharge !== undefined) updateFields.service_charge = Number(req.body.serviceCharge);
    if (req.body.depositMonths !== undefined) updateFields.deposit_months = Number(req.body.depositMonths);
    if (req.body.bedrooms !== undefined) updateFields.bedrooms = Number(req.body.bedrooms);
    if (req.body.bathrooms !== undefined) updateFields.bathrooms = Number(req.body.bathrooms);
    if (req.body.sizeSqft !== undefined || req.body.size !== undefined) updateFields.size_sqft = Number(req.body.sizeSqft || req.body.size);
    if (req.body.furnished !== undefined) updateFields.furnished = req.body.furnished;
    if (req.body.hasWifi !== undefined) updateFields.has_wifi = parseBool(req.body.hasWifi);
    if (req.body.hasGas !== undefined) updateFields.has_gas = parseBool(req.body.hasGas);
    if (req.body.hasLift !== undefined) updateFields.has_lift = parseBool(req.body.hasLift);
    if (req.body.hasGenerator !== undefined) updateFields.has_generator = parseBool(req.body.hasGenerator);
    if (req.body.genderAllowed !== undefined) updateFields.gender_allowed = req.body.genderAllowed;
    if (req.body.description !== undefined) updateFields.description = req.body.description;
    if (req.body.status !== undefined) updateFields.status = req.body.status;

    if (req.body.tenantType) {
      let tType = req.body.tenantType;
      if (typeof tType === 'string') {
        try { tType = JSON.parse(tType); } catch (e) { tType = [tType]; }
      }
      updateFields.tenant_type = tType;
    }

    await listingModel.updateListing(id, updateFields, imageUrls);
    const updated = await listingModel.getListingById(id);

    res.status(200).json({
      success: true,
      message: 'Listing updated successfully.',
      listing: updated
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/listings/:id
 * @desc    Delete a listing (Owner or Admin)
 * @access  Private (Owner, Admin)
 */
const deleteListing = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await listingModel.getListingById(id);

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: `Property listing with ID ${id} not found.`
      });
    }

    if (existing.ownerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You do not have permission to delete this listing.'
      });
    }

    await listingModel.deleteListing(id);

    res.status(200).json({
      success: true,
      message: 'Listing deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/listings/:id/status
 * @desc    Quick toggle availability status ('available' / 'rented')
 * @access  Private (Owner, Admin)
 */
const toggleListingStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['available', 'rented'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be either 'available' or 'rented'."
      });
    }

    const existing = await listingModel.getListingById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: `Property listing with ID ${id} not found.`
      });
    }

    if (existing.ownerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You do not have permission to update this listing.'
      });
    }

    await listingModel.updateListingStatus(id, status);

    res.status(200).json({
      success: true,
      message: `Listing marked as ${status}.`,
      status
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/listings
 * @desc    Search and filter public property listings with pagination
 * @access  Public
 */
const getListings = async (req, res, next) => {
  try {
    const {
      area,
      minRent,
      maxRent,
      bedrooms,
      bathrooms,
      furnished,
      tenantType,
      genderAllowed,
      hasWifi,
      hasGas,
      hasLift,
      search,
      sortBy,
      page,
      limit
    } = req.query;

    const result = await listingModel.searchListings({
      area,
      minRent,
      maxRent,
      bedrooms,
      bathrooms,
      furnished,
      tenantType,
      genderAllowed,
      hasWifi,
      hasGas,
      hasLift,
      search,
      sortBy,
      page,
      limit
    });

    res.status(200).json({
      success: true,
      count: result.listings.length,
      pagination: result.pagination,
      listings: result.listings
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getListings,
  createListing,
  getMyListings,
  getListingById,
  updateListing,
  deleteListing,
  toggleListingStatus
};
