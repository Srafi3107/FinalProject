const { pool } = require('../config/db');

const formatRange = (values) => {
  if (!values || values.length === 0) return '—';
  const min = Math.min(...values);
  const max = Math.max(...values);
  if (min === max) return `৳ ${min.toLocaleString()}`;
  return `৳ ${min.toLocaleString()} - ${max.toLocaleString()}`;
};

/**
 * Get market listings from MySQL with portal statistics & chart series
 */
const getMarketListings = async (filters = {}) => {
  const { area, source, limit = 100 } = filters;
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

  sql += ` ORDER BY area ASC, rent ASC LIMIT ?`;
  params.push(Number(limit));

  const [rows] = await pool.query(sql, params);

  const [stats] = await pool.query(
    `SELECT source,
            COUNT(*) AS total_count,
            ROUND(AVG(rent)) AS avg_rent,
            MIN(rent) AS min_rent,
            MAX(rent) AS max_rent
     FROM market_listings
     GROUP BY source
     ORDER BY source ASC`
  );

  // Build area table & chart series from real DB rows
  const byArea = {};
  const sourceSet = new Set();

  for (const r of rows) {
    sourceSet.add(r.source);
    if (!byArea[r.area]) {
      byArea[r.area] = { area: r.area, all: [], sublet: [], twoBed: [], threeBed: [], sources: new Set(), bySource: {} };
    }
    const bucket = byArea[r.area];
    const rent = Number(r.rent);
    bucket.all.push(rent);
    bucket.sources.add(r.source);
    if (!bucket.bySource[r.source]) bucket.bySource[r.source] = [];
    bucket.bySource[r.source].push(rent);

    if (Number(r.bedrooms) <= 1) bucket.sublet.push(rent);
    else if (Number(r.bedrooms) === 2) bucket.twoBed.push(rent);
    else bucket.threeBed.push(rent);
  }

  const areaKeys = Object.keys(byArea).sort();
  const avg = (arr) => (arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0);

  const areaTable = areaKeys.map((areaName) => {
    const b = byArea[areaName];
    return {
      area: areaName,
      sublet: formatRange(b.sublet),
      twoBed: formatRange(b.twoBed),
      threeBed: formatRange(b.threeBed),
      avgRent: avg(b.all),
      source: Array.from(b.sources).join(' / ')
    };
  });

  const avgRentByArea = {
    labels: areaKeys,
    data: areaKeys.map((k) => avg(byArea[k].all))
  };

  const sourcesList = Array.from(sourceSet).sort();
  const websiteComparison = {
    areas: areaKeys,
    series: sourcesList.map((src) => ({
      source: src,
      data: areaKeys.map((areaName) => avg(byArea[areaName].bySource[src] || []))
    }))
  };

  const allRents = rows.map((r) => Number(r.rent));
  const summary = {
    totalListings: rows.length,
    averageRent: avg(allRents),
    sources: sourcesList
  };

  return {
    listings: rows,
    portalStats: stats,
    summary,
    areaTable,
    avgRentByArea,
    websiteComparison
  };
};

/**
 * Predict baseline rent for a flat in Dhaka/BD using heuristic regression
 */
const predictRent = (features) => {
  const {
    area = 'Mirpur',
    bedrooms = 2,
    sizeSqft = 1000,
    furnished = 'Unfurnished',
    hasGas = true,
    hasLift = false,
    hasGenerator = false
  } = features;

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
    'Motijheel': 19,
    'Chattogram': 17,
    'Gazipur': 9
  };

  const rate = AREA_RATE_PER_SQFT[area] || 18;
  const effectiveSize = Number(sizeSqft) || (Number(bedrooms) * 450);

  let predicted = effectiveSize * rate;
  if (furnished === 'Furnished') predicted *= 1.25;
  else if (furnished === 'Semi-Furnished') predicted *= 1.12;

  if (hasGas) predicted += 1000;
  if (hasLift) predicted += 1500;
  if (hasGenerator) predicted += 1000;

  const estimatedRent = Math.round(predicted / 500) * 500;
  return {
    area,
    sizeSqft: effectiveSize,
    predictedRent: estimatedRent,
    range: {
      min: Math.round(estimatedRent * 0.88),
      max: Math.round(estimatedRent * 1.15)
    },
    ratePerSqft: rate
  };
};

/**
 * Check if an asking rent is overpriced compared to market benchmarks
 */
const evaluateOverpriced = (askingRent, features) => {
  const prediction = predictRent(features);
  const diffPercent = Math.round(((askingRent - prediction.predictedRent) / prediction.predictedRent) * 100);
  const isOverpriced = diffPercent >= 25;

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
