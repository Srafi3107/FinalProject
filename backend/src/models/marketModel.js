const { pool } = require('../config/db');

/**
 * Get scraped market listings with filters & statistical averages
 */
const getMarketListings = async (filters = {}) => {
  const { area, source, limit = 50 } = filters;
  let sql = `SELECT * FROM market_listings WHERE 1=1`;
  const params = [];

  if (area && area !== 'all') {
    sql += ` AND area = ?`;
    params.push(area);
  }
  if (source && source !== 'all') {
    sql += ` AND source = ?`;
    params.push(source);
  }

  sql += ` ORDER BY rent ASC LIMIT ?`;
  params.push(Number(limit));

  const [rows] = await pool.query(sql, params);

  // Compute summary stats
  const [stats] = await pool.query(
    `SELECT source,
            COUNT(*) AS total_count,
            ROUND(AVG(rent)) AS avg_rent,
            MIN(rent) AS min_rent,
            MAX(rent) AS max_rent
     FROM market_listings
     GROUP BY source`
  );

  return {
    listings: rows,
    portalStats: stats
  };
};

/**
 * Predict baseline rent for a flat in Dhaka using ML / heuristic regression
 * Factors: Area baseline, size in sqft, bedrooms, furnished premium, lift, gas
 */
const predictRent = (features) => {
  const {
    area = 'Mirpur',
    bedrooms = 2,
    bathrooms = 2,
    sizeSqft = 1000,
    furnished = 'Unfurnished',
    hasGas = true,
    hasLift = false,
    hasGenerator = false
  } = features;

  // Base rent rates per sqft across Dhaka neighborhoods
  const AREA_RATE_PER_SQFT = {
    'Gulshan': 38,
    'Banani': 35,
    'Dhanmondi': 28,
    'Uttara': 22,
    'Bashundhara': 20,
    'Mohammadpur': 18,
    'Mirpur': 15,
    'Badda': 14,
    'Rampura': 14,
    'Motijheel': 19
  };

  const rate = AREA_RATE_PER_SQFT[area] || 18;
  const effectiveSize = Number(sizeSqft) || (Number(bedrooms) * 450);

  // Base calculation
  let predicted = effectiveSize * rate;

  // Furnishing coefficient
  if (furnished === 'Furnished') predicted *= 1.25;
  else if (furnished === 'Semi-Furnished') predicted *= 1.12;

  // Amenity additions
  if (hasGas) predicted += 1000;
  if (hasLift) predicted += 1500;
  if (hasGenerator) predicted += 1000;

  // Round to nearest 500 BDT
  const estimatedRent = Math.round(predicted / 500) * 500;
  const reasonableRange = {
    min: Math.round(estimatedRent * 0.88),
    max: Math.round(estimatedRent * 1.15)
  };

  return {
    area,
    sizeSqft: effectiveSize,
    predictedRent: estimatedRent,
    range: reasonableRange,
    ratePerSqft: rate
  };
};

/**
 * Check if an asking rent is overpriced compared to market benchmarks
 */
const evaluateOverpriced = (askingRent, features) => {
  const prediction = predictRent(features);
  const diffPercent = Math.round(((askingRent - prediction.predictedRent) / prediction.predictedRent) * 100);
  const isOverpriced = diffPercent >= 25; // 25% or more above market median

  return {
    askingRent: Number(askingRent),
    predictedRent: prediction.predictedRent,
    diffPercent,
    isOverpriced,
    fairRange: prediction.range
  };
};

module.exports = {
  getMarketListings,
  predictRent,
  evaluateOverpriced
};
