// HomeMatch Mock Data — Realistic Bangladesh Housing Dataset
// Locations: Dhaka neighborhoods + Chattogram, Gazipur, Savar

export const DHAKA_AREAS = [
  'Mirpur',
  'Dhanmondi',
  'Uttara',
  'Mohammadpur',
  'Banani',
  'Gulshan',
  'Bashundhara',
  'Badda',
  'Rampura',
  'Motijheel',
  'Azimpur',
  'Gazipur',
  'Chattogram'
];

export const mockListings = [
  {
    id: 1,
    title: '3-Bed Family & Bachelor Flat near Mirpur-10 Metro Station',
    area: 'Mirpur',
    address: 'Mirpur-10, Block-C, Near Metro Rail Station, Dhaka',
    rent: 20000,
    bedrooms: 3,
    bathrooms: 2,
    size: 1180,
    furnished: 'Unfurnished',
    hasWifi: true,
    hasGas: true,
    hasLift: false,
    hasGenerator: false,
    tenantType: ['bachelor', 'family', 'job_holder'],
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
    description: '3-bedroom middle-class apartment on the 4th floor with mosaic stairs, grilled balcony, and rooftop access. Walking distance to Mirpur-10 Metro Rail Station and local bazar. Titas line gas, WASA water, and caretaker available.',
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
    title: 'Single Bachelor Room Sublet with Shared Kitchen in Jigatola',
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
    tenantType: ['bachelor', 'student', 'job_holder'],
    genderAllowed: 'male',
    isAvailable: true,
    rating: 4.8,
    reviewsCount: 8,
    images: [
      '/images/listings/student_room.jpg',
      '/images/listings/dhanmondi_jigatola.jpg',
      '/images/listings/simple_bathroom.jpg'
    ],
    description: 'Clean single room for a university student or job holder in Jigatola, Dhanmondi. Includes single bed, study table, ceiling fan, and broadband WiFi. Shared kitchen with Titas gas and rooftop drying area.',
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
    title: '2-Bed Residential Apartment in Uttara Sector 11',
    area: 'Uttara',
    address: 'Sector 11, Road 18, Uttara, Dhaka',
    rent: 25000,
    bedrooms: 2,
    bathrooms: 2,
    size: 1080,
    furnished: 'Semi-Furnished',
    hasWifi: true,
    hasGas: true,
    hasLift: true,
    hasGenerator: true,
    tenantType: ['family', 'job_holder'],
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
    description: 'Well-maintained 2-bedroom apartment in peaceful Uttara Sector 11. Features tiled floors, front security gate with darwan, lift, generator backup, and 2 balconies with safety grills.',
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
    title: 'Female Student Seat near NSU & IUB Gate',
    area: 'Bashundhara',
    address: 'Block-D, Road 4, Bashundhara R/A, Dhaka',
    rent: 6500,
    bedrooms: 1,
    bathrooms: 1,
    size: 210,
    furnished: 'Furnished',
    hasWifi: true,
    hasGas: true,
    hasLift: true,
    hasGenerator: true,
    tenantType: ['student'],
    genderAllowed: 'female',
    isAvailable: true,
    rating: 4.9,
    reviewsCount: 11,
    images: [
      '/images/listings/bashundhara_area.jpg',
      '/images/listings/student_room.jpg',
      '/images/listings/simple_bathroom.jpg'
    ],
    description: 'Shared student seat for female students (NSU, IUB, AIUB). 24-hour building guard, CCTV at main gate, shared fridge, and broadband WiFi. Easy walking distance to campus.',
    owner: {
      id: 104,
      name: 'Farhana Akhter',
      phone: '01671122334',
      isVerified: true,
      memberSince: 'August 2024'
    },
    depositMonths: 1,
    serviceCharge: 1200,
    createdAt: '2026-10-02'
  },
  {
    id: 5,
    title: '4-Bed Modern Apartment in Banani Model Town',
    area: 'Banani',
    address: 'Road 11, Block-F, Banani, Dhaka',
    rent: 52000,
    bedrooms: 4,
    bathrooms: 4,
    size: 2150,
    furnished: 'Semi-Furnished',
    hasWifi: true,
    hasGas: true,
    hasLift: true,
    hasGenerator: true,
    tenantType: ['family', 'job_holder'],
    genderAllowed: 'any',
    isAvailable: true,
    rating: 4.8,
    reviewsCount: 22,
    images: [
      '/images/listings/banani_house.jpg',
      '/images/listings/bd_entryway.jpg',
      '/images/listings/simple_bedroom.jpg',
      '/images/listings/simple_bathroom.jpg'
    ],
    description: 'Spacious 4-bedroom apartment in Banani Model Town with ground-floor car parking, lift, full generator backup, intercom, and servant room with attached bath.',
    owner: {
      id: 105,
      name: 'Rafiqul Islam',
      phone: '01715566778',
      isVerified: true,
      memberSince: 'November 2023'
    },
    depositMonths: 2,
    serviceCharge: 6000,
    createdAt: '2026-09-20'
  },
  {
    id: 6,
    title: '2-Bed Budget Bachelor & Family Flat in Mohammadpur',
    area: 'Mohammadpur',
    address: 'Tajmahal Road / Katasur, Mohammadpur, Dhaka',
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
    genderAllowed: 'male',
    isAvailable: true,
    rating: 4.3,
    reviewsCount: 6,
    images: [
      '/images/listings/dhanmondi_roof.jpg',
      '/images/listings/bd_stairs.jpg',
      '/images/listings/bengal_kitchen.jpg'
    ],
    description: 'Affordable 2-bedroom flat on the 3rd floor, suitable for 3-4 students or a small family. Line gas, prepaid electricity meter, and easy bus access from Mohammadpur Bus Stand.',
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
    id: 7,
    title: '3-Bed Brick Residential Apartment near Azimpur',
    area: 'Azimpur',
    address: 'Azimpur Road, Near Lalbagh, Dhaka',
    rent: 22000,
    bedrooms: 3,
    bathrooms: 2,
    size: 1200,
    furnished: 'Unfurnished',
    hasWifi: true,
    hasGas: true,
    hasLift: true,
    hasGenerator: true,
    tenantType: ['family', 'job_holder'],
    genderAllowed: 'any',
    isAvailable: true,
    rating: 4.7,
    reviewsCount: 15,
    images: [
      '/images/listings/ajimpur_concord.jpg',
      '/images/listings/dhanmondi_asra.jpg',
      '/images/listings/bd_stairs.jpg'
    ],
    description: 'Red-brick apartment complex in Azimpur close to Dhaka University and New Market. Wide staircase, lift, 24/7 water supply, and secure gated compound.',
    owner: {
      id: 107,
      name: 'Shahidul Alam',
      phone: '01718899001',
      isVerified: true,
      memberSince: 'December 2023'
    },
    depositMonths: 2,
    serviceCharge: 3000,
    createdAt: '2026-10-03'
  },
  {
    id: 8,
    title: '3-Bed Family Flat in Banasree Block-E',
    area: 'Rampura',
    address: 'Banasree, Block-E, Road 6, Rampura, Dhaka',
    rent: 21000,
    bedrooms: 3,
    bathrooms: 3,
    size: 1320,
    furnished: 'Unfurnished',
    hasWifi: true,
    hasGas: true,
    hasLift: true,
    hasGenerator: false,
    tenantType: ['family'],
    genderAllowed: 'any',
    isAvailable: true,
    rating: 4.6,
    reviewsCount: 9,
    images: [
      '/images/listings/banasree_building.jpg',
      '/images/listings/mugda_balcony.jpg',
      '/images/listings/bengal_kitchen.jpg'
    ],
    description: 'Calm residential flat in Banasree Block-E with 2 grilled balconies, drawing-dining space, Titas pipeline gas, and rooftop access for family use.',
    owner: {
      id: 108,
      name: 'Dr. Nurul Huda',
      phone: '01917766554',
      isVerified: true,
      memberSince: 'February 2024'
    },
    depositMonths: 2,
    serviceCharge: 2500,
    createdAt: '2026-09-18'
  },
  {
    id: 9,
    title: 'Bachelor Room with Balcony near Pragati Sarani',
    area: 'Badda',
    address: 'Middle Badda, Near Link Road, Dhaka',
    rent: 7500,
    bedrooms: 1,
    bathrooms: 1,
    size: 200,
    furnished: 'Semi-Furnished',
    hasWifi: true,
    hasGas: true,
    hasLift: false,
    hasGenerator: false,
    tenantType: ['bachelor', 'student'],
    genderAllowed: 'male',
    isAvailable: true,
    rating: 4.2,
    reviewsCount: 5,
    images: [
      '/images/listings/mugda_balcony.jpg',
      '/images/listings/student_room.jpg',
      '/images/listings/mirpur_rooftop.jpg'
    ],
    description: 'Simple bachelor room for students or office workers near Middle Badda. Easy bus and rickshaw access along Pragati Sarani to Rampura and Kuril.',
    owner: {
      id: 109,
      name: 'Zahid Hasan',
      phone: '01814433221',
      isVerified: false,
      memberSince: 'July 2024'
    },
    depositMonths: 1,
    serviceCharge: 1000,
    createdAt: '2026-09-29'
  },
  {
    id: 10,
    title: '3-Bed Flat near Motijheel & Dilkusha',
    area: 'Motijheel',
    address: 'Arambagh / Motijheel, Dhaka',
    rent: 28000,
    bedrooms: 3,
    bathrooms: 2,
    size: 1350,
    furnished: 'Semi-Furnished',
    hasWifi: true,
    hasGas: true,
    hasLift: true,
    hasGenerator: true,
    tenantType: ['family', 'job_holder'],
    genderAllowed: 'any',
    isAvailable: true,
    rating: 4.5,
    reviewsCount: 12,
    images: [
      '/images/listings/dhanmondi_building.jpg',
      '/images/listings/bd_entryway.jpg',
      '/images/listings/simple_bedroom.jpg'
    ],
    description: 'Convenient flat for bank and office employees working in Motijheel and Dilkusha. 5 minutes walk from Motijheel Metro station.',
    owner: {
      id: 110,
      name: 'Mustafizur Rahman',
      phone: '01713322110',
      isVerified: true,
      memberSince: 'April 2024'
    },
    depositMonths: 2,
    serviceCharge: 3500,
    createdAt: '2026-09-22'
  },
  {
    id: 11,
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
    tenantType: ['family', 'job_holder'],
    genderAllowed: 'any',
    isAvailable: true,
    rating: 4.7,
    reviewsCount: 10,
    images: [
      '/images/listings/chattogram_khulshi.jpg',
      '/images/listings/bd_stairs.jpg',
      '/images/listings/bengal_kitchen.jpg'
    ],
    description: 'Bright residential apartment in South Khulshi, Chattogram with hill breeze, separate dining room, lift, and guarded parking area.',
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
    id: 12,
    title: 'Brick & Tin-Shed Family Village House in Gazipur',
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
    description: 'Peaceful independent brick and tin-shed Bangladeshi family house with open front courtyard (uthan), mango trees, and tube-well/water supply in Gazipur.',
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

// Current Demo Tenant User Profile
export const defaultTenantProfile = {
  id: 1,
  name: 'Tanvir Ahmed',
  email: 'tanvir@homematch.bd',
  phone: '01712345678',
  role: 'tenant',
  isVerified: true,
  university: 'North South University (NSU)',
  occupation: 'Undergrad Student (Computer Science)',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  bio: 'CS student at NSU. Very neat and organized. Looking for quiet roommates in Mirpur or Dhanmondi who respect sleep schedules.',
  // Housing Needs
  housingPreferences: {
    targetBudget: 15000,
    preferredAreas: ['Mirpur', 'Dhanmondi', 'Mohammadpur'],
    roomType: 'bachelor', // 'flat', 'bachelor', 'seat'
    furnished: 'Furnished',
    wifiRequired: true,
    gasRequired: true,
    liftRequired: true,
    moveInDate: '2026-11-01'
  },
  // Lifestyle Habits (AI Features)
  lifestyleHabits: {
    smoking: 'non_smoker', // 'non_smoker', 'smoker', 'occasional'
    cleanliness: 5, // 1 to 5 scale
    sleepTime: 'normal', // 'early' (before 11pm), 'normal' (11pm-1am), 'night_owl' (after 1am)
    cookingFrequency: 'daily', // 'none', 'occasional', 'daily'
    guestsPolicy: 'weekends_only', // 'no_guests', 'weekends_only', 'flexible'
    genderPreference: 'male' // 'male', 'female', 'any'
  }
};

// Realistic Dhaka Roommate Candidates for AI Matching
export const mockRoommates = [
  {
    id: 201,
    name: 'Sazzad Hossain',
    age: 23,
    gender: 'male',
    occupation: 'Student @ BRAC University',
    institution: 'BRACU (CSE)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    preferredAreas: ['Mirpur', 'Mohammadpur', 'Dhanmondi'],
    budget: 12000,
    isVerified: true,
    bio: 'Coding enthusiast and final year student. Prefer a neat environment with minimal noise during exam weeks.',
    // Lifestyle attributes
    smoking: 'non_smoker',
    cleanliness: 5,
    sleepTime: 'normal',
    cookingFrequency: 'occasional',
    guestsPolicy: 'weekends_only',
    // AI Match computation for defaultTenant
    matchScore: 96,
    reasons: [
      'Both strict non-smokers (30% weight)',
      'Identical cleanliness level: 5/5 (25% weight)',
      'Both sleep between 11 PM - 1 AM (20% weight)',
      'Compatible shared budget in Mirpur'
    ]
  },
  {
    id: 202,
    name: 'Mahir Faisal',
    age: 25,
    gender: 'male',
    occupation: 'Junior Software Engineer',
    institution: 'Brain Station 23',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    preferredAreas: ['Mirpur', 'Banani', 'Uttara'],
    budget: 16000,
    isVerified: true,
    bio: 'Full-stack developer working hybrid. Quiet, tidy, and cooks breakfast and dinner at home.',
    smoking: 'non_smoker',
    cleanliness: 4,
    sleepTime: 'night_owl',
    cookingFrequency: 'daily',
    guestsPolicy: 'weekends_only',
    matchScore: 89,
    reasons: [
      'Both non-smokers (30% weight)',
      'High cleanliness alignment: 4/5 vs 5/5',
      'Both cook at home regularly',
      'Within similar Mirpur budget range'
    ]
  },
  {
    id: 203,
    name: 'Anika Tabassum',
    age: 22,
    gender: 'female',
    occupation: 'BBA Student @ NSU',
    institution: 'North South University',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
    preferredAreas: ['Bashundhara', 'Badda'],
    budget: 10000,
    isVerified: true,
    bio: 'Studious 3rd year student. Non-smoker, early riser, loves keeping common spaces spick and span.',
    smoking: 'non_smoker',
    cleanliness: 5,
    sleepTime: 'early',
    cookingFrequency: 'daily',
    guestsPolicy: 'no_guests',
    matchScore: 92,
    reasons: [
      'Both non-smokers (30% weight)',
      'Top cleanliness score: 5/5 (25% weight)',
      'Compatible student living budget',
      'Common preference for quiet study hours'
    ]
  },
  {
    id: 204,
    name: 'Zubair Rahman',
    age: 24,
    gender: 'male',
    occupation: 'Accounting Student @ Dhaka University',
    institution: 'University of Dhaka',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80',
    preferredAreas: ['Dhanmondi', 'Mohammadpur', 'Motijheel'],
    budget: 9000,
    isVerified: false,
    bio: 'Passionate about sports and debate. Looking for shared room or flat sublet near Nilkhet/Dhanmondi.',
    smoking: 'non_smoker',
    cleanliness: 3,
    sleepTime: 'normal',
    cookingFrequency: 'none',
    guestsPolicy: 'flexible',
    matchScore: 78,
    reasons: [
      'Both non-smokers (30% weight)',
      'Matching sleep schedule (11 PM - 1 AM)',
      'Dhanmondi area overlap'
    ]
  },
  {
    id: 205,
    name: 'Nusrat Jahan',
    age: 24,
    gender: 'female',
    occupation: 'Digital Marketer',
    institution: 'Agency @ Banani',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    preferredAreas: ['Banani', 'Gulshan', 'Bashundhara'],
    budget: 18000,
    isVerified: true,
    bio: 'Working professional in advertising. Friendly, tidy, and loves sharing weekend cooking.',
    smoking: 'non_smoker',
    cleanliness: 4,
    sleepTime: 'normal',
    cookingFrequency: 'occasional',
    guestsPolicy: 'weekends_only',
    matchScore: 85,
    reasons: [
      'Both non-smokers (30% weight)',
      'Cleanliness alignment: 4/5',
      'Compatible peaceful weekend schedule'
    ]
  },
  {
    id: 206,
    name: 'Rashedul Karim',
    age: 26,
    gender: 'male',
    occupation: 'Bank Officer',
    institution: 'City Bank Ltd',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80',
    preferredAreas: ['Motijheel', 'Rampura', 'Dhanmondi'],
    budget: 14000,
    isVerified: true,
    bio: 'Corporate banker. Disciplined schedule, early sleeper, non-smoker, looking for clean apartment mate.',
    smoking: 'non_smoker',
    cleanliness: 4,
    sleepTime: 'early',
    cookingFrequency: 'none',
    guestsPolicy: 'no_guests',
    matchScore: 81,
    reasons: [
      'Both non-smokers (30% weight)',
      'High cleanliness habit: 4/5',
      'Dhanmondi area match'
    ]
  }
];

// Current Demo Property Owner Profile
export const defaultOwnerProfile = {
  id: 101,
  name: 'Engr. Mofazzal Hossain',
  email: 'owner@homematch.bd',
  phone: '01711223344',
  role: 'owner',
  isVerified: true,
  memberSince: 'March 2024',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80',
  propertiesCount: 3
};

// Mock Visit & Rent Requests for Property Owner
export const mockRequests = [
  {
    id: 301,
    type: 'visit',
    listingId: 1,
    listingTitle: 'Sunny 3-Bed Family/Bachelor Flat near Metro Station',
    listingArea: 'Mirpur',
    tenantName: 'Tanvir Ahmed',
    tenantPhone: '01712345678',
    tenantEmail: 'tanvir@homematch.bd',
    tenantOccupation: 'CS Student @ NSU',
    isTenantVerified: true,
    targetDate: '2026-10-12',
    preferredSlot: 'Afternoon (3:00 PM - 5:00 PM)',
    message: 'Hello, I want to visit the flat with two of my university classmates. We are looking to move in next month.',
    status: 'pending',
    createdAt: '2026-10-08'
  },
  {
    id: 302,
    type: 'rent',
    listingId: 1,
    listingTitle: 'Sunny 3-Bed Family/Bachelor Flat near Metro Station',
    listingArea: 'Mirpur',
    tenantName: 'Sazzad Hossain',
    tenantPhone: '01811223344',
    tenantEmail: 'sazzad@bracu.ac.bd',
    tenantOccupation: 'Student @ BRACU',
    isTenantVerified: true,
    offerRent: 22000,
    message: 'We inspected the building and love the proximity to Metro Station. We are 3 bachelor students ready to pay 2 months advance.',
    status: 'pending',
    createdAt: '2026-10-07'
  },
  {
    id: 303,
    type: 'visit',
    listingId: 1,
    listingTitle: 'Sunny 3-Bed Family/Bachelor Flat near Metro Station',
    listingArea: 'Mirpur',
    tenantName: 'Mahir Faisal',
    tenantPhone: '01999887766',
    tenantEmail: 'mahir@brainstation-23.com',
    tenantOccupation: 'Software Engineer',
    isTenantVerified: true,
    targetDate: '2026-10-14',
    preferredSlot: 'Evening (6:00 PM - 8:00 PM)',
    message: 'Interested in the bachelor flat. Available to visit after office hours.',
    status: 'accepted',
    createdAt: '2026-10-06'
  },
  {
    id: 304,
    type: 'rent',
    listingId: 2,
    listingTitle: 'Furnished Bachelor Room Sublet with Attached Balcony',
    listingArea: 'Dhanmondi',
    tenantName: 'Zubair Rahman',
    tenantPhone: '01511223344',
    tenantEmail: 'zubair@du.ac.bd',
    tenantOccupation: 'Student @ DU',
    isTenantVerified: false,
    offerRent: 9000,
    message: 'Looking for single sublet seat starting from November 1st.',
    status: 'rejected',
    createdAt: '2026-10-05'
  }
];

// Mock Users for Admin Dashboard & Verification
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
  },
  {
    id: 5,
    name: 'Anika Tabassum',
    email: 'anika@nsu.edu.bd',
    phone: '01671122334',
    role: 'tenant',
    isVerified: true,
    idType: 'Student ID',
    idNumber: 'NSU-2210452',
    university: 'North South University',
    joinedAt: '2026-09-20',
    status: 'active'
  },
  {
    id: 6,
    name: 'Abdul Malek',
    email: 'malek.properties@yahoo.com',
    phone: '01815544332',
    role: 'owner',
    isVerified: false,
    idType: 'National ID (NID)',
    idNumber: '19852619017264819',
    joinedAt: '2026-10-04',
    status: 'active'
  }
];

// Mock Reports for Admin Handling
export const mockReports = [
  {
    id: 401,
    reportedType: 'listing',
    targetId: 6,
    targetTitle: 'Affordable 2-Bed Bachelor Mess Flat in Mohammadpur',
    reporterName: 'Sazzad Hossain',
    reporterEmail: 'sazzad@bracu.ac.bd',
    reason: 'Misleading description',
    details: 'The listing mentioned line gas available, but on visiting we found only empty cylinders and no gas connection.',
    status: 'pending',
    createdAt: '2026-10-08'
  },
  {
    id: 402,
    reportedType: 'user',
    targetId: 4,
    targetTitle: 'Kamrul Hasan (Owner)',
    reporterName: 'Tanvir Ahmed',
    reporterEmail: 'tanvir@homematch.bd',
    reason: 'Unprofessional behavior / demanding middleman cash',
    details: 'Owner asked for an extra Tk 2,000 cash upfront before allowing us to enter the flat for a scheduled visit.',
    status: 'pending',
    createdAt: '2026-10-07'
  },
  {
    id: 403,
    reportedType: 'listing',
    targetId: 9,
    targetTitle: 'Bachelor Sublet Room in Middle Badda',
    reporterName: 'Mahir Faisal',
    reporterEmail: 'mahir@brainstation-23.com',
    reason: 'Outdated listing / Already rented',
    details: 'Listing is still active on HomeMatch, but caretaker said it was rented 2 weeks ago.',
    status: 'resolved',
    createdAt: '2026-10-02'
  }
];

// Mock Scraped Market Rent Data (Top 3 rental websites in Bangladesh: Bikroy, bdHousing, Rents.com.bd)
export const mockMarketData = {
  summary: {
    totalScrapedListings: 1480,
    cheapestArea: 'Badda (৳ 12,400)',
    mostExpensiveArea: 'Gulshan (৳ 68,500)',
    averageDhakaRent: 28400,
    lastUpdated: 'October 10, 2026',
    sources: ['Bikroy.com', 'bdHousing.com', 'Rents.com.bd']
  },
  avgRentByArea: {
    labels: ['Mirpur', 'Dhanmondi', 'Uttara', 'Mohammadpur', 'Banani', 'Gulshan', 'Bashundhara', 'Badda', 'Rampura', 'Motijheel'],
    data: [18500, 32000, 26500, 21000, 54000, 68500, 28000, 12400, 16800, 29000]
  },
  avgRentByBedrooms: {
    labels: ['1 Bed / Sublet', '2 Bedrooms', '3 Bedrooms', '4+ Bedrooms'],
    data: [9200, 18500, 28000, 52000]
  },
  websiteComparison: {
    areas: ['Mirpur', 'Dhanmondi', 'Uttara', 'Banani'],
    bikroy: [18000, 31500, 26000, 53000],
    bdHousing: [19000, 32500, 27000, 55000],
    rentsBd: [18500, 32000, 26500, 54000]
  },
  listingsPerWebsite: {
    labels: ['Bikroy.com', 'bdHousing.com', 'Rents.com.bd'],
    data: [620, 490, 370]
  },
  furnishedVsUnfurnished: {
    labels: ['Fully Furnished', 'Semi-Furnished', 'Unfurnished'],
    data: [310, 520, 650]
  },
  rentTrendOverTime: {
    labels: ['May 2026', 'Jun 2026', 'Jul 2026', 'Aug 2026', 'Sep 2026', 'Oct 2026'],
    data: [24200, 24800, 25500, 26100, 27200, 28400]
  }
};

// Mock Reviews for Dhaka Properties and Owners
export const mockReviews = [
  {
    id: 501,
    listingId: 1,
    userName: 'Tanvir Ahmed',
    userRole: 'Student (BRACU)',
    userAvatar: '👨‍🎓',
    rating: 5,
    date: 'October 4, 2026',
    comment: 'Lived here for 8 months during semester. Very calm location near Mirpur-10 metro station. Landlord Rafiq uncle is very supportive and never bothers tenants unreasonably.',
    pros: 'Near Metro, continuous line gas, friendly landlord',
    cons: 'Night gate locks at 11:30 PM'
  },
  {
    id: 502,
    listingId: 1,
    userName: 'Zubair Hossain',
    userRole: 'Software Engineer',
    userAvatar: '👨‍💻',
    rating: 4,
    date: 'September 18, 2026',
    comment: 'Great internet connectivity and DESCO electricity rarely dropped. Clean stairs and lift always operational. Recommended for quiet bachelors.',
    pros: 'Lift working 24/7, high speed fiber optic',
    cons: 'Service charge went up slightly'
  },
  {
    id: 503,
    listingId: 2,
    userName: 'Anika Tabassum',
    userRole: 'Doctor (DMC)',
    userAvatar: '👩‍⚕️',
    rating: 5,
    date: 'September 29, 2026',
    comment: 'Super peaceful environment near Dhanmondi lake. Security guard is vigilant and family environment is top notch.',
    pros: 'Lake view, safe parking, 24/7 generator backup',
    cons: 'Rent is slightly on the higher side'
  },
  {
    id: 504,
    listingId: 4,
    userName: 'Nabila Rahman',
    userRole: 'NSU Student',
    userAvatar: '👩‍🎓',
    rating: 5,
    date: 'October 1, 2026',
    comment: 'Best female sublet in Bashundhara Block D. Safe biometric entry, clean kitchen, and walking distance to campus.',
    pros: 'Biometric gate, zero brokerage, friendly flatmates',
    cons: 'Visitor curfew applies'
  }
];




