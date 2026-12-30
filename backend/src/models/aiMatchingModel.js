const { pool } = require('../config/db');

/**
 * Weights for 5 lifestyle dimensions + budget/area compatibility
 * Total = 1.0 (100%)
 * 1. Smoking: 30% (Highest conflict factor in Dhaka shared flats)
 * 2. Cleanliness: 25% (Daily hygiene friction)
 * 3. Sleep Routine: 20% (Quiet hours & exam preparation)
 * 4. Budget & Area: 15% (Financial & location alignment)
 * 5. Cooking & Guests: 10% (Kitchen usage & outside visitors)
 */
const WEIGHTS = {
  smoking: 0.30,
  cleanliness: 0.25,
  sleepTime: 0.20,
  budgetArea: 0.15,
  cookingGuests: 0.10
};

/**
 * Compute smoking similarity (0.0 to 1.0)
 */
const computeSmokingScore = (s1, s2) => {
  if (!s1 || !s2) return 0.5;
  if (s1 === s2) return 1.0;
  if ((s1 === 'non_smoker' && s2 === 'smoker') || (s1 === 'smoker' && s2 === 'non_smoker')) {
    return 0.1; // Strong incompatibility
  }
  return 0.6; // Occasional / balcony compromise
};

/**
 * Compute cleanliness similarity (1 to 5 scale normalized to 0.0 - 1.0)
 */
const computeCleanlinessScore = (c1, c2) => {
  const clean1 = Number(c1 || 3);
  const clean2 = Number(c2 || 3);
  const diff = Math.abs(clean1 - clean2); // 0 to 4
  return Math.max(0, 1 - diff / 4);
};

/**
 * Compute sleep routine similarity
 */
const computeSleepScore = (sl1, sl2) => {
  if (!sl1 || !sl2) return 0.5;
  if (sl1 === sl2) return 1.0;
  if ((sl1 === 'early' && sl2 === 'night_owl') || (sl1 === 'night_owl' && sl2 === 'early')) {
    return 0.2; // Clashing sleep schedules
  }
  return 0.7; // Early vs Normal or Normal vs Night Owl
};

/**
 * Compute budget and Dhaka area overlap score
 */
const computeBudgetAreaScore = (t1, t2) => {
  // Budget ratio similarity
  const b1 = Number(t1.target_budget || 15000);
  const b2 = Number(t2.target_budget || 15000);
  const budgetDiff = Math.abs(b1 - b2);
  const avgBudget = (b1 + b2) / 2;
  const budgetSimilarity = Math.max(0, 1 - budgetDiff / avgBudget);

  // Area overlap
  let areas1 = [];
  let areas2 = [];
  try {
    areas1 = typeof t1.preferred_areas === 'string' ? JSON.parse(t1.preferred_areas) : (t1.preferred_areas || []);
    areas2 = typeof t2.preferred_areas === 'string' ? JSON.parse(t2.preferred_areas) : (t2.preferred_areas || []);
  } catch (e) {
    areas1 = ['Mirpur'];
    areas2 = ['Mirpur'];
  }

  const commonAreas = areas1.filter(a => areas2.includes(a));
  const areaSimilarity = commonAreas.length > 0 ? 1.0 : 0.3;

  return 0.5 * budgetSimilarity + 0.5 * areaSimilarity;
};

/**
 * Compute cooking and guests policy similarity
 */
const computeCookingGuestsScore = (t1, t2) => {
  let cookingSim = 0.5;
  if (t1.cooking_frequency && t2.cooking_frequency) {
    cookingSim = t1.cooking_frequency === t2.cooking_frequency ? 1.0 : 0.6;
  }

  let guestsSim = 0.5;
  if (t1.guests_policy && t2.guests_policy) {
    if (t1.guests_policy === t2.guests_policy) guestsSim = 1.0;
    else if ((t1.guests_policy === 'no_guests' && t2.guests_policy === 'flexible') ||
             (t1.guests_policy === 'flexible' && t2.guests_policy === 'no_guests')) {
      guestsSim = 0.2;
    } else {
      guestsSim = 0.6;
    }
  }

  return 0.5 * cookingSim + 0.5 * guestsSim;
};

/**
 * Calculate multi-attribute compatibility breakdown and overall score
 */
const calculateRoommateCompatibility = (currentTenant, otherTenant) => {
  const smokingScore = computeSmokingScore(currentTenant.smoking, otherTenant.smoking);
  const cleanlinessScore = computeCleanlinessScore(currentTenant.cleanliness, otherTenant.cleanliness);
  const sleepScore = computeSleepScore(currentTenant.sleep_time, otherTenant.sleep_time);
  const budgetAreaScore = computeBudgetAreaScore(currentTenant, otherTenant);
  const cookingGuestsScore = computeCookingGuestsScore(currentTenant, otherTenant);

  // Overall Weighted Cosine / Multi-attribute score (0 to 100)
  const weightedSum = (
    smokingScore * WEIGHTS.smoking +
    cleanlinessScore * WEIGHTS.cleanliness +
    sleepScore * WEIGHTS.sleepTime +
    budgetAreaScore * WEIGHTS.budgetArea +
    cookingGuestsScore * WEIGHTS.cookingGuests
  );

  const overallMatch = Math.min(99, Math.max(50, Math.round(weightedSum * 100)));

  return {
    matchPercentage: overallMatch,
    breakdown: {
      smoking: Math.round(smokingScore * 100),
      cleanliness: Math.round(cleanlinessScore * 100),
      sleepTime: Math.round(sleepScore * 100),
      budgetArea: Math.round(budgetAreaScore * 100),
      cookingGuests: Math.round(cookingGuestsScore * 100)
    }
  };
};

/**
 * K-Nearest Neighbors (KNN) to find top-K matching roommates across Dhaka
 */
const findMatchingRoommates = async (userId, options = {}) => {
  const k = Number(options.limit || 20);
  const filterArea = options.area || null;
  const filterGender = options.gender || null;

  // 1. Fetch current user tenant profile (if authenticated)
  let currentProfile = null;
  if (userId) {
    const [currentUserRows] = await pool.query(
      `SELECT tp.*, u.name, u.email, u.phone, u.avatar, u.is_verified
       FROM tenant_profiles tp
       JOIN users u ON tp.user_id = u.id
       WHERE tp.user_id = ?`,
      [userId]
    );
    currentProfile = currentUserRows[0] || null;
  }

  if (!currentProfile) {
    // Baseline reference profile when browsing anonymously or before profile exists
    currentProfile = {
      user_id: userId || 0,
      smoking: 'non_smoker',
      cleanliness: 5,
      sleep_time: 'normal',
      cooking_frequency: 'daily',
      guests_policy: 'weekends_only',
      target_budget: 15000,
      preferred_areas: '["Mirpur", "Dhanmondi"]',
      gender: 'male',
      gender_preference: 'any'
    };
  }

  // 2. Fetch other prospective roommates
  const excludeId = userId ? Number(userId) : 0;
  const [otherCandidates] = await pool.query(
    `SELECT tp.*,
            u.id AS user_id, u.name, u.email, u.phone, u.avatar, u.is_verified,
            u.verification_doc_type, u.created_at AS member_since
     FROM users u
     JOIN tenant_profiles tp ON u.id = tp.user_id
     WHERE u.id != ? AND u.role = 'tenant' AND u.is_blocked = FALSE`,
    [excludeId]
  );

  // 3. Compute compatibility vector for each candidate
  const scoredRoommates = otherCandidates.map(candidate => {
    const { matchPercentage, breakdown } = calculateRoommateCompatibility(currentProfile, candidate);

    let candidateAreas = [];
    try {
      candidateAreas = typeof candidate.preferred_areas === 'string'
        ? JSON.parse(candidate.preferred_areas)
        : (candidate.preferred_areas || []);
    } catch (e) {
      candidateAreas = [];
    }

    const smoking = candidate.smoking || 'non_smoker';
    const cleanliness = Number(candidate.cleanliness || 3);
    const sleepTime = candidate.sleep_time || 'normal';
    const cookingFrequency = candidate.cooking_frequency || 'occasional';
    const guestsPolicy = candidate.guests_policy || 'weekends_only';
    const targetBudget = Number(candidate.target_budget || 15000);

    return {
      id: candidate.user_id,
      name: candidate.name,
      email: candidate.email,
      phone: candidate.phone,
      avatar: candidate.avatar || null,
      isVerified: Boolean(candidate.is_verified),
      university: candidate.institution || '',
      institution: candidate.institution || '',
      occupation: candidate.occupation || 'Tenant',
      bio: candidate.bio || '',
      age: candidate.age || null,
      gender: candidate.gender || 'male',
      matchScore: matchPercentage,
      compatibilityBreakdown: breakdown,
      budget: targetBudget,
      targetBudget,
      preferredAreas: candidateAreas,
      roomType: candidate.room_type || 'bachelor',
      smoking,
      cleanliness,
      sleepTime,
      cookingFrequency,
      guestsPolicy,
      habits: {
        smoking,
        cleanliness,
        sleepTime,
        cookingFrequency,
        guestsPolicy
      }
    };
  });

  // 4. Apply optional filters
  let filtered = scoredRoommates;
  if (filterArea && filterArea !== 'all') {
    filtered = filtered.filter(r => r.preferredAreas.includes(filterArea));
  }
  if (filterGender && filterGender !== 'any') {
    filtered = filtered.filter(r => r.gender === filterGender);
  }

  // 5. KNN Sort by highest compatibility match score
  filtered.sort((a, b) => b.matchScore - a.matchScore);

  return filtered.slice(0, k);
};

module.exports = {
  findMatchingRoommates,
  calculateRoommateCompatibility,
  WEIGHTS
};
