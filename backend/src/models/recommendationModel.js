const { pool } = require('../config/db');
const { formatListing } = require('./listingModel');

/**
 * Content-based recommendation engine for Dhaka rental properties
 * Matches tenant's budget, preferred areas, and requested amenities against listings
 */
const getRecommendedListings = async (userId, limit = 4) => {
  // 1. Fetch tenant preferences
  const [profiles] = await pool.query(
    `SELECT * FROM tenant_profiles WHERE user_id = ?`,
    [userId]
  );

  let targetBudget = 15000;
  let preferredAreas = ['Mirpur', 'Dhanmondi'];
  let wifiRequired = false;
  let gasRequired = false;
  let liftRequired = false;

  if (profiles.length > 0) {
    const p = profiles[0];
    targetBudget = Number(p.target_budget || 15000);
    try {
      preferredAreas = typeof p.preferred_areas === 'string'
        ? JSON.parse(p.preferred_areas)
        : (p.preferred_areas || ['Mirpur']);
    } catch (e) {
      preferredAreas = ['Mirpur'];
    }
    wifiRequired = Boolean(p.wifi_required);
    gasRequired = Boolean(p.gas_required);
    liftRequired = Boolean(p.lift_required);
  }

  // 2. Fetch available listings
  const [rows] = await pool.query(
    `SELECT l.*,
            u.name AS owner_name,
            u.email AS owner_email,
            u.phone AS owner_phone,
            u.is_verified AS owner_is_verified,
            (SELECT image_url FROM listing_images WHERE listing_id = l.id ORDER BY is_cover DESC, id ASC LIMIT 1) AS cover_image
     FROM listings l
     LEFT JOIN users u ON l.owner_id = u.id
     WHERE l.status = 'available' AND l.is_approved = TRUE`
  );

  // 3. Compute Content-Based similarity score
  const scored = rows.map(listing => {
    let score = 0;

    const reasons = [];

    // A. Area match (40% weight)
    if (preferredAreas.includes(listing.area)) {
      score += 40;
      reasons.push(`Matches preferred area (${listing.area})`);
    } else {
      score += 10;
    }

    // B. Budget proximity (35% weight)
    const diff = Math.abs(listing.rent - targetBudget);
    const budgetScore = Math.max(0, 35 * (1 - diff / Math.max(1, targetBudget)));
    score += budgetScore;
    if (listing.rent <= targetBudget + 5000) {
      reasons.push(`Close to target budget (৳ ${Number(listing.rent).toLocaleString()}/mo)`);
    }

    // C. Amenity matching (25% weight)
    let amenityPoints = 0;
    let totalChecks = 0;
    if (wifiRequired) {
      totalChecks++;
      if (listing.has_wifi) {
        amenityPoints += 10;
        reasons.push('WiFi available');
      }
    }
    if (gasRequired) {
      totalChecks++;
      if (listing.has_gas) {
        amenityPoints += 10;
        reasons.push('Gas supply available');
      }
    }
    if (liftRequired) {
      totalChecks++;
      if (listing.has_lift) {
        amenityPoints += 5;
        reasons.push('Lift available');
      }
    }
    if (totalChecks === 0) {
      score += 25; // No specific requirements
    } else {
      score += Math.min(25, amenityPoints);
    }

    const formatted = formatListing(listing);
    return {
      ...formatted,
      recommendationScore: Math.min(99, Math.round(score)),
      aiScore: Math.min(99, Math.round(score)),
      aiReasons: reasons.slice(0, 3)
    };
  });

  // Sort descending by recommendation score
  scored.sort((a, b) => b.recommendationScore - a.recommendationScore);

  return scored.slice(0, Number(limit));
};

module.exports = {
  getRecommendedListings
};
