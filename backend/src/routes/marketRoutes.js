const express = require('express');
const router = express.Router();
const {
  getMarketData,
  getRentPrediction,
  checkOverpriced
} = require('../controllers/marketController');

// GET /api/market - Market listings & portal averages
router.get('/', getMarketData);

// POST /api/market/predict - ML rent predictor
router.post('/predict', getRentPrediction);

// POST /api/market/check-overpriced - Overpriced detector
router.post('/check-overpriced', checkOverpriced);

module.exports = router;
