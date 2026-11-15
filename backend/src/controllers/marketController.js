const { getMarketListings, predictRent, evaluateOverpriced } = require('../models/marketModel');

/**
 * @route   GET /api/market
 * @desc    Get scraped market rental dataset with portal statistics
 * @access  Public
 */
const getMarketData = async (req, res, next) => {
  try {
    const { area, source, limit } = req.query;
    const data = await getMarketListings({ area, source, limit });

    res.json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/market/predict
 * @desc    ML rent price prediction for given flat specs
 * @access  Public
 */
const getRentPrediction = (req, res, next) => {
  try {
    const result = predictRent(req.body);
    res.json({
      success: true,
      prediction: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/market/check-overpriced
 * @desc    Compare asking rent against market benchmark
 * @access  Public
 */
const checkOverpriced = (req, res, next) => {
  try {
    const { askingRent, ...features } = req.body;
    if (!askingRent) {
      return res.status(400).json({ success: false, message: 'askingRent is required' });
    }

    const evaluation = evaluateOverpriced(Number(askingRent), features);

    res.json({
      success: true,
      evaluation
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMarketData,
  getRentPrediction,
  checkOverpriced
};
