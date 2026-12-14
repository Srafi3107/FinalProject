// HomeMatch Data — Real-life Bangladesh Housing & Rental Dataset
// Sources: Bikroy.com, BDhousing.com, TheTolet.com

export const DHAKA_AREAS = [
  'Mirpur',
  'Dhanmondi',
  'Uttara',
  'Mohammadpur',
  'Chattogram',
  'Gazipur'
];

export const mockListings = [
  {
    id: 1,
    title: '3-Bed Family & Bachelor Flat near Mirpur-10 Metro',
    area: 'Mirpur',
    address: 'Mirpur-10, Block-C, Dhaka 1216',
    rent: 22000,
    bedrooms: 3,
    bathrooms: 2,
    size: 1180,
    furnished: 'Unfurnished',
    hasWifi: true,
    hasGas: true,
    hasLift: false,
    hasGenerator: false,
    tenantType: ['bachelor', 'family'],
    genderAllowed: 'any',
    isAvailable: true,
    rating: 4.7,
    reviewsCount: 14,
    images: [
      '/images/listings/mirpur_colony.jpg',
      '/images/listings/bd_stairs.jpg',
      '/images/listings/bengal_kitchen.jpg',
      '/images/listings/mirpur_rooftop.jpg'
    ],
    description: '4th-floor 3-bedroom apartment with mosaic stairs, grilled balcony, and rooftop access. Walking distance to Mirpur-10 Metro Rail Station and local bazar. Titas line gas and WASA water.',
    owner: {
      id: 101,
      name: 'Engr. Mofazzal Hossain',
      phone: '01711223344',
      isVerified: true,
      memberSince: 'March 2024'
    },
    depositMonths: 2,
    serviceCharge: 2000,
    createdAt: '2026-09-28'
  },
  {
    id: 2,
    title: 'Single Bachelor Room Sublet in Jigatola',
    area: 'Dhanmondi',
    address: 'Jigatola, Road 9/A, Dhanmondi, Dhaka 1209',
    rent: 8500,
    bedrooms: 1,
    bathrooms: 1,
    size: 240,
    furnished: 'Furnished',
    hasWifi: true,
    hasGas: true,
    hasLift: false,
    hasGenerator: false,
    tenantType: ['bachelor', 'student'],
    genderAllowed: 'male',
    isAvailable: true,
    rating: 4.8,
    reviewsCount: 8,
    images: [
      '/images/listings/student_room.jpg',
      '/images/listings/dhanmondi_jigatola.jpg',
      '/images/listings/simple_bathroom.jpg'
    ],
    description: 'Single room for a student or job holder in Jigatola, Dhanmondi. Includes bed, study table, ceiling fan, and broadband WiFi. Shared kitchen with line gas.',
    owner: {
      id: 102,
      name: 'Kamrul Hasan',
      phone: '01819876543',
      isVerified: true,
      memberSince: 'January 2024'
    },
    depositMonths: 1,
    serviceCharge: 1000,
    createdAt: '2026-10-01'
  },
  {
    id: 3,
    title: '3-Bed Family Apartment in Uttara Sector 11',
    area: 'Uttara',
    address: 'Sector 11, Road 18, Uttara, Dhaka 1230',
    rent: 32000,
    bedrooms: 3,
    bathrooms: 3,
    size: 1450,
    furnished: 'Unfurnished',
    hasWifi: true,
    hasGas: true,
    hasLift: true,
    hasGenerator: true,
    tenantType: ['family'],
    genderAllowed: 'any',
    isAvailable: true,
    rating: 4.6,
    reviewsCount: 19,
    images: [
      '/images/listings/uttara_buildings.jpg',
      '/images/listings/bd_entryway.jpg',
      '/images/listings/simple_bedroom.jpg',
      '/images/listings/bengal_kitchen.jpg'
    ],
    description: '3-bedroom flat in Uttara Sector 11 with front security gate, darwan, lift, generator backup, and two balconies with safety grills.',
    owner: {
      id: 103,
      name: 'Begum Shamsunnahar',
      phone: '01912345678',
      isVerified: true,
      memberSince: 'May 2023'
    },
    depositMonths: 2,
    serviceCharge: 3500,
    createdAt: '2026-09-15'
  },
  {
    id: 4,
    title: '2-Bed Budget Flat near Tajmahal Road',
    area: 'Mohammadpur',
    address: 'Katasur / Tajmahal Road, Mohammadpur, Dhaka 1207',
    rent: 15500,
    bedrooms: 2,
    bathrooms: 2,
    size: 840,
    furnished: 'Unfurnished',
    hasWifi: true,
    hasGas: true,
    hasLift: false,
    hasGenerator: false,
    tenantType: ['bachelor', 'student', 'family'],
    genderAllowed: 'any',
    isAvailable: true,
    rating: 4.3,
    reviewsCount: 6,
    images: [
      '/images/listings/dhanmondi_roof.jpg',
      '/images/listings/bd_stairs.jpg',
      '/images/listings/bengal_kitchen.jpg'
    ],
    description: '3rd-floor 2-bedroom flat suitable for 3-4 students or a small family. Line gas, prepaid electricity meter, and easy bus access from Mohammadpur.',
    owner: {
      id: 106,
      name: 'Abdul Malek',
      phone: '01815544332',
      isVerified: false,
      memberSince: 'June 2024'
    },
    depositMonths: 2,
    serviceCharge: 1500,
    createdAt: '2026-09-25'
  },
  {
    id: 5,
    title: '3-Bed Apartment in South Khulshi, Chattogram',
    area: 'Chattogram',
    address: 'South Khulshi Residential Area, Chattogram',
    rent: 24000,
    bedrooms: 3,
    bathrooms: 2,
    size: 1400,
    furnished: 'Unfurnished',
    hasWifi: true,
    hasGas: true,
    hasLift: true,
    hasGenerator: true,
    tenantType: ['family'],
    genderAllowed: 'any',
    isAvailable: true,
    rating: 4.7,
    reviewsCount: 10,
    images: [
      '/images/listings/chattogram_khulshi.jpg',
      '/images/listings/bd_stairs.jpg',
      '/images/listings/bengal_kitchen.jpg'
    ],
    description: 'Residential apartment in South Khulshi, Chattogram with separate dining space, lift, and guarded ground-floor parking.',
    owner: {
      id: 111,
      name: 'Nurul Absar',
      phone: '01819223344',
      isVerified: true,
      memberSince: 'January 2024'
    },
    depositMonths: 2,
    serviceCharge: 2800,
    createdAt: '2026-10-04'
  },
  {
    id: 6,
    title: 'Brick & Tin-Shed Family House in Gazipur',
    area: 'Gazipur',
    address: 'Kapasia Road, Gazipur Sadar',
    rent: 8000,
    bedrooms: 2,
    bathrooms: 1,
    size: 950,
    furnished: 'Unfurnished',
    hasWifi: false,
    hasGas: true,
    hasLift: false,
    hasGenerator: false,
    tenantType: ['family'],
    genderAllowed: 'any',
    isAvailable: true,
    rating: 4.5,
    reviewsCount: 4,
    images: [
      '/images/listings/brick_house_bd.jpg',
      '/images/listings/village_house.jpg',
      '/images/listings/village_tin_house.jpg'
    ],
    description: 'Independent brick and tin-shed Bangladeshi family house with open front courtyard, trees, and water supply in Gazipur.',
    owner: {
      id: 112,
      name: 'Haji Abdur Rahim',
      phone: '01712998877',
      isVerified: true,
      memberSince: 'March 2024'
    },
    depositMonths: 1,
    serviceCharge: 500,
    createdAt: '2026-10-05'
  }
];

export const defaultTenantProfile = {
  id: 1,
  name: 'Tanvir Ahmed',
  email: 'tanvir@homematch.bd',
  phone: '01712345678',
  role: 'tenant',
  isVerified: true,
  university: 'North South University (NSU)',
  occupation: 'CSE Student',
  bio: 'CS student looking for a quiet roommate in Mirpur or Dhanmondi.',
  housingPreferences: {
    targetBudget: 12000,
    preferredAreas: ['Mirpur', 'Dhanmondi', 'Mohammadpur'],
    roomType: 'bachelor',
    furnished: 'Unfurnished',
    wifiRequired: true,
    gasRequired: true,
    liftRequired: false,
    moveInDate: '2026-11-01'
  },
  lifestyleHabits: {
    smoking: 'non_smoker',
    cleanliness: 5,
    sleepTime: 'normal',
    cookingFrequency: 'daily',
    guestsPolicy: 'weekends_only',
    genderPreference: 'male'
  }
};

export const mockRoommates = [
  {
    id: 201,
    name: 'Sazzad Hossain',
    age: 23,
    gender: 'male',
    occupation: 'CSE Student, BRAC University',
    institution: 'BRACU',
    preferredAreas: ['Mirpur', 'Dhanmondi'],
    budget: 10000,
    isVerified: true,
    bio: 'Final year CSE student. Prefer a quiet, clean room during exams.',
    smoking: 'non_smoker',
    cleanliness: 5,
    sleepTime: 'normal',
    cookingFrequency: 'occasional',
    guestsPolicy: 'weekends_only',
    matchScore: 96,
    reasons: ['Non-smoker', 'Cleanliness 5/5', 'Normal sleep hours']
  },
  {
    id: 202,
    name: 'Mahir Faisal',
    age: 25,
    gender: 'male',
    occupation: 'Junior Software Engineer',
    institution: 'Mirpur / Uttara',
    preferredAreas: ['Mirpur', 'Uttara'],
    budget: 14000,
    isVerified: true,
    bio: 'Software developer working hybrid. Quiet, tidy, cooks at home.',
    smoking: 'non_smoker',
    cleanliness: 4,
    sleepTime: 'night_owl',
    cookingFrequency: 'daily',
    guestsPolicy: 'weekends_only',
    matchScore: 89,
    reasons: ['Non-smoker', 'Cleanliness 4/5', 'Mirpur area match']
  },
  {
    id: 203,
    name: 'Anika Tabassum',
    age: 22,
    gender: 'female',
    occupation: 'BBA Student, NSU',
    institution: 'NSU',
    preferredAreas: ['Uttara', 'Mirpur'],
    budget: 9000,
    isVerified: true,
    bio: '3rd year student. Non-smoker, early sleeper, prefers quiet study hours.',
    smoking: 'non_smoker',
    cleanliness: 5,
    sleepTime: 'early',
    cookingFrequency: 'daily',
    guestsPolicy: 'no_guests',
    matchScore: 92,
    reasons: ['Non-smoker', 'Cleanliness 5/5', 'Quiet study routine']
  },
  {
    id: 204,
    name: 'Zubair Rahman',
    age: 24,
    gender: 'male',
    occupation: 'Accounting Student, DU',
    institution: 'Dhaka University',
    preferredAreas: ['Dhanmondi', 'Mohammadpur'],
    budget: 8500,
    isVerified: false,
    bio: 'Looking for a shared room or sublet near Jigatola or Mohammadpur.',
    smoking: 'non_smoker',
    cleanliness: 3,
    sleepTime: 'normal',
    cookingFrequency: 'none',
    guestsPolicy: 'flexible',
    matchScore: 80,
    reasons: ['Non-smoker', 'Normal sleep hours', 'Dhanmondi area match']
  }
];

export const defaultOwnerProfile = {
  id: 101,
  name: 'Engr. Mofazzal Hossain',
  email: 'owner@homematch.bd',
  phone: '01711223344',
  role: 'owner',
  isVerified: true,
  memberSince: 'March 2024',
  propertiesCount: 2
};

export const mockRequests = [
  {
    id: 301,
    type: 'visit',
    listingId: 1,
    listingTitle: '3-Bed Family & Bachelor Flat near Mirpur-10 Metro',
    listingArea: 'Mirpur',
    tenantName: 'Tanvir Ahmed',
    tenantPhone: '01712345678',
    tenantEmail: 'tanvir@homematch.bd',
    tenantOccupation: 'CSE Student, NSU',
    isTenantVerified: true,
    targetDate: '2026-10-12',
    preferredSlot: 'Afternoon (3:00 PM - 5:00 PM)',
    message: 'Want to visit the flat with two classmates.',
    status: 'pending',
    createdAt: '2026-10-08'
  },
  {
    id: 302,
    type: 'rent',
    listingId: 1,
    listingTitle: '3-Bed Family & Bachelor Flat near Mirpur-10 Metro',
    listingArea: 'Mirpur',
    tenantName: 'Sazzad Hossain',
    tenantPhone: '01811223344',
    tenantEmail: 'sazzad@bracu.ac.bd',
    tenantOccupation: 'Student, BRACU',
    isTenantVerified: true,
    offerRent: 22000,
    message: '3 students ready to pay 2 months advance.',
    status: 'pending',
    createdAt: '2026-10-07'
  }
];

export const mockUsers = [
  {
    id: 1,
    name: 'Tanvir Ahmed',
    email: 'tanvir@homematch.bd',
    phone: '01712345678',
    role: 'tenant',
    isVerified: true,
    idType: 'Student ID',
    idNumber: 'NSU-2121345',
    university: 'North South University',
    joinedAt: '2026-09-10',
    status: 'active'
  },
  {
    id: 2,
    name: 'Engr. Mofazzal Hossain',
    email: 'owner@homematch.bd',
    phone: '01711223344',
    role: 'owner',
    isVerified: true,
    idType: 'National ID (NID)',
    idNumber: '19822692019482910',
    joinedAt: '2026-08-15',
    status: 'active'
  },
  {
    id: 3,
    name: 'Sazzad Hossain',
    email: 'sazzad@bracu.ac.bd',
    phone: '01811223344',
    role: 'tenant',
    isVerified: false,
    idType: 'Student ID',
    idNumber: 'BRACU-2030112',
    university: 'BRAC University',
    joinedAt: '2026-10-01',
    status: 'active'
  },
  {
    id: 4,
    name: 'Kamrul Hasan',
    email: 'kamrul@gmail.com',
    phone: '01819876543',
    role: 'owner',
    isVerified: false,
    idType: 'National ID (NID)',
    idNumber: '19792695018371922',
    joinedAt: '2026-10-03',
    status: 'active'
  }
];

export const mockReports = [
  {
    id: 401,
    reportedType: 'listing',
    targetId: 4,
    targetTitle: '2-Bed Budget Flat near Tajmahal Road',
    reporterName: 'Sazzad Hossain',
    reporterEmail: 'sazzad@bracu.ac.bd',
    reason: 'Gas connection mismatch',
    details: 'Listing said line gas, but uses cylinder gas.',
    status: 'pending',
    createdAt: '2026-10-08'
  }
];

// Market Rent Summary based on Bikroy.com, BDhousing.com, TheTolet.com
export const mockMarketData = {
  summary: {
    totalScrapedListings: 640,
    cheapestArea: 'Gazipur (৳ 8,500)',
    mostExpensiveArea: 'Dhanmondi (৳ 38,000)',
    averageDhakaRent: 23500,
    lastUpdated: 'December 2026',
    sources: ['Bikroy.com', 'BDhousing.com', 'TheTolet.com']
  },
  avgRentByArea: {
    labels: ['Mirpur', 'Dhanmondi', 'Uttara', 'Mohammadpur', 'Chattogram', 'Gazipur'],
    data: [22000, 38000, 32000, 17500, 24000, 8500]
  },
  areaTable: [
    { area: 'Mirpur', sublet: '৳ 6,000 - 10,000', twoBed: '৳ 15,000 - 20,000', threeBed: '৳ 20,000 - 30,000', source: 'Bikroy / BDhousing' },
    { area: 'Dhanmondi', sublet: '৳ 8,000 - 14,000', twoBed: '৳ 25,000 - 34,000', threeBed: '৳ 35,000 - 50,000', source: 'BDhousing / Bikroy' },
    { area: 'Uttara', sublet: '৳ 7,000 - 11,000', twoBed: '৳ 20,000 - 28,000', threeBed: '৳ 30,000 - 45,000', source: 'BDhousing / TheTolet' },
    { area: 'Mohammadpur', sublet: '৳ 5,000 - 8,500', twoBed: '৳ 14,000 - 18,000', threeBed: '৳ 19,000 - 26,000', source: 'Bikroy / TheTolet' },
    { area: 'Chattogram (Khulshi)', sublet: '৳ 6,500 - 9,500', twoBed: '৳ 16,000 - 22,000', threeBed: '৳ 22,000 - 32,000', source: 'BDhousing' },
    { area: 'Gazipur', sublet: '৳ 3,500 - 5,500', twoBed: '৳ 7,500 - 11,000', threeBed: '৳ 11,000 - 16,000', source: 'Bikroy' }
  ],
  websiteComparison: {
    areas: ['Mirpur', 'Dhanmondi', 'Uttara', 'Mohammadpur'],
    bikroy: [21000, 36000, 30500, 16500],
    bdHousing: [23500, 40000, 34000, 18500],
    theTolet: [21500, 37500, 31500, 17500]
  }
};

export const mockReviews = [
  {
    id: 501,
    listingId: 1,
    userName: 'Tanvir Ahmed',
    userRole: 'Student (NSU)',
    rating: 5,
    date: 'October 4, 2026',
    comment: 'Calm location near Mirpur-10 metro station. Line gas is regular and landlord is cooperative.',
    pros: 'Near Metro, line gas',
    cons: 'Main gate closes at 11:30 PM'
  },
  {
    id: 502,
    listingId: 2,
    userName: 'Zubair Rahman',
    userRole: 'Student (DU)',
    rating: 4,
    date: 'September 29, 2026',
    comment: 'Good location in Jigatola, easy to walk to Dhanmondi Road 9/A.',
    pros: 'Good WiFi, central area',
    cons: 'No lift'
  }
];
