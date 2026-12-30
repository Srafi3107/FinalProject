-- ============================================================================
-- HomeMatch Seed Data — Clean Realistic Test Data for Dhaka & Bangladesh
-- Target RDBMS: MySQL 8.0+
-- Default Demo Password for all seeded users: "password123"
-- Verified Bcrypt Hash: $2b$10$ec9dW3QjblquSYV1QKzzLe2xdkXkJo9cv2QGc48cEdZA76LlqeOCy
-- ============================================================================

USE `homematch_db`;

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE `reports`;
TRUNCATE TABLE `reviews`;
TRUNCATE TABLE `favorites`;
TRUNCATE TABLE `property_requests`;
TRUNCATE TABLE `roommate_requests`;
TRUNCATE TABLE `listing_images`;
TRUNCATE TABLE `listings`;
TRUNCATE TABLE `tenant_profiles`;
TRUNCATE TABLE `users`;
TRUNCATE TABLE `market_listings`;
SET FOREIGN_KEY_CHECKS = 1;

-- ----------------------------------------------------------------------------
-- 1. Seed Users (1 Admin, 3 Tenants, 2 Property Owners)
-- ----------------------------------------------------------------------------
INSERT INTO `users` (`id`, `name`, `email`, `password`, `phone`, `role`, `avatar`, `is_verified`, `verification_doc_type`, `verification_doc_number`, `created_at`) VALUES
(1, 'System Administrator', 'admin@homematch.bd', '$2b$10$ec9dW3QjblquSYV1QKzzLe2xdkXkJo9cv2QGc48cEdZA76LlqeOCy', '01700000000', 'admin', NULL, TRUE, 'nid', '19901234567890123', NOW()),
(2, 'Tanvir Ahmed', 'tanvir@homematch.bd', '$2b$10$ec9dW3QjblquSYV1QKzzLe2xdkXkJo9cv2QGc48cEdZA76LlqeOCy', '01712345678', 'tenant', NULL, TRUE, 'student_id', 'NSU-2121345', NOW()),
(3, 'Sazzad Hossain', 'sazzad@bracu.ac.bd', '$2b$10$ec9dW3QjblquSYV1QKzzLe2xdkXkJo9cv2QGc48cEdZA76LlqeOCy', '01811223344', 'tenant', NULL, TRUE, 'student_id', 'BRACU-20301122', NOW()),
(4, 'Nabila Rahman', 'nabila@nsu.edu', '$2b$10$ec9dW3QjblquSYV1QKzzLe2xdkXkJo9cv2QGc48cEdZA76LlqeOCy', '01611223344', 'tenant', NULL, TRUE, 'student_id', 'NSU-2210456', NOW()),
(5, 'Engr. Mofazzal Hossain', 'mofazzal@gmail.com', '$2b$10$ec9dW3QjblquSYV1QKzzLe2xdkXkJo9cv2QGc48cEdZA76LlqeOCy', '01711223344', 'owner', NULL, TRUE, 'nid', '19651234567890123', NOW()),
(6, 'Farhana Akhter', 'farhana.bashundhara@gmail.com', '$2b$10$ec9dW3QjblquSYV1QKzzLe2xdkXkJo9cv2QGc48cEdZA76LlqeOCy', '01671122334', 'owner', NULL, TRUE, 'nid', '19821234567890987', NOW());

-- ----------------------------------------------------------------------------
-- 2. Seed Tenant Profiles
-- ----------------------------------------------------------------------------
INSERT INTO `tenant_profiles` (`user_id`, `age`, `gender`, `occupation`, `institution`, `bio`, `target_budget`, `preferred_areas`, `room_type`, `furnished_preference`, `wifi_required`, `gas_required`, `lift_required`, `smoking`, `cleanliness`, `sleep_time`, `cooking_frequency`, `guests_policy`, `gender_preference`) VALUES
(2, 22, 'male', 'CS Student', 'North South University', 'Final year CS student. Neat, organized, looking for quiet flatmates in Mirpur or Dhanmondi.', 15000, '["Mirpur", "Dhanmondi", "Mohammadpur"]', 'bachelor', 'Semi-Furnished', TRUE, TRUE, TRUE, 'non_smoker', 5, 'normal', 'daily', 'weekends_only', 'male'),
(3, 23, 'male', 'CSE Student', 'BRAC University', 'Coding enthusiast. Prefer a neat, quiet environment during exam weeks.', 12000, '["Mirpur", "Mohammadpur", "Dhanmondi"]', 'bachelor', 'Semi-Furnished', TRUE, TRUE, FALSE, 'non_smoker', 5, 'normal', 'occasional', 'weekends_only', 'male'),
(4, 21, 'female', 'BBA Student', 'North South University', 'Looking for female roommates who value cleanliness and a peaceful study environment.', 14000, '["Bashundhara", "Uttara"]', 'seat', 'Furnished', TRUE, TRUE, TRUE, 'non_smoker', 5, 'early', 'occasional', 'no_guests', 'female');

-- ----------------------------------------------------------------------------
-- 3. Seed Property Listings (using local public/images/listings photos)
-- ----------------------------------------------------------------------------
INSERT INTO `listings` (`id`, `owner_id`, `title`, `area`, `address`, `rent`, `service_charge`, `deposit_months`, `bedrooms`, `bathrooms`, `size_sqft`, `furnished`, `has_wifi`, `has_gas`, `has_lift`, `has_generator`, `tenant_type`, `gender_allowed`, `description`, `status`, `is_approved`, `predicted_rent`, `is_overpriced`) VALUES
(1, 5, '3-Bed Family & Bachelor Flat near Mirpur-10 Metro', 'Mirpur', 'Mirpur-10, Block-C, Dhaka 1216', 22000, 2500, 2, 3, 2, 1200, 'Semi-Furnished', TRUE, TRUE, TRUE, TRUE, '["bachelor", "family", "student"]', 'any', 'Spacious 3-bedroom apartment with cross-ventilation and rooftop access. Walking distance to Mirpur-10 Metro Rail Station. Titas line gas and WASA water.', 'available', TRUE, 21500, FALSE),
(2, 5, 'Furnished Bachelor Room Sublet in Jigatola', 'Dhanmondi', 'Jigatola, Road 9/A, Dhanmondi, Dhaka 1209', 9500, 1000, 1, 1, 1, 260, 'Furnished', TRUE, TRUE, FALSE, FALSE, '["bachelor", "student"]', 'male', 'Single master room for male student or executive. Includes bed, study table, broadband WiFi, and attached balcony.', 'available', TRUE, 10000, FALSE),
(3, 6, 'Modern 3-Bed Family Apartment in Uttara Sector 11', 'Uttara', 'Sector 11, Road 4, Uttara, Dhaka 1230', 32000, 3500, 2, 3, 3, 1450, 'Unfurnished', TRUE, TRUE, TRUE, TRUE, '["family"]', 'any', 'Contemporary 3-bedroom flat with security gate, darwan, lift, generator backup, and two balconies.', 'available', TRUE, 31000, FALSE),
(4, 6, 'Female Student Sublet Seat near NSU & IUB', 'Bashundhara', 'Block-D, Road 4, Bashundhara R/A, Dhaka', 7500, 1500, 1, 1, 1, 220, 'Furnished', TRUE, TRUE, TRUE, TRUE, '["student"]', 'female', 'Exclusive seat for female university students. 24/7 security guard, walking distance to NSU campus.', 'available', TRUE, 7800, FALSE),
(5, 5, 'Affordable 2-Bed Flat near Tajmahal Road', 'Mohammadpur', 'Tajmahal Road, Mohammadpur, Dhaka 1207', 16000, 1500, 2, 2, 2, 850, 'Unfurnished', TRUE, TRUE, FALSE, FALSE, '["bachelor", "student", "family"]', 'any', 'Budget-friendly 2-bedroom flat ideal for students or small families. Line gas and prepaid electricity meter.', 'available', TRUE, 15500, FALSE),
(6, 6, '3-Bed Apartment in South Khulshi, Chattogram', 'Chattogram', 'South Khulshi Residential Area, Chattogram', 24000, 2500, 2, 3, 2, 1400, 'Unfurnished', TRUE, TRUE, TRUE, TRUE, '["family"]', 'any', 'Quiet residential apartment with dining area, lift, and guarded parking.', 'available', TRUE, 23800, FALSE);

-- ----------------------------------------------------------------------------
-- 4. Seed Listing Images
-- ----------------------------------------------------------------------------
INSERT INTO `listing_images` (`listing_id`, `image_url`, `is_cover`) VALUES
(1, '/images/listings/mirpur_colony.jpg', TRUE),
(1, '/images/listings/bd_stairs.jpg', FALSE),
(1, '/images/listings/bengal_kitchen.jpg', FALSE),
(2, '/images/listings/student_room.jpg', TRUE),
(2, '/images/listings/dhanmondi_jigatola.jpg', FALSE),
(2, '/images/listings/simple_bathroom.jpg', FALSE),
(3, '/images/listings/uttara_buildings.jpg', TRUE),
(3, '/images/listings/bd_entryway.jpg', FALSE),
(3, '/images/listings/simple_bedroom.jpg', FALSE),
(4, '/images/listings/bashundhara_area.jpg', TRUE),
(4, '/images/listings/simple_bedroom.jpg', FALSE),
(5, '/images/listings/dhanmondi_roof.jpg', TRUE),
(5, '/images/listings/bengal_kitchen.jpg', FALSE),
(6, '/images/listings/chattogram_khulshi.jpg', TRUE),
(6, '/images/listings/bd_stairs.jpg', FALSE);

-- ----------------------------------------------------------------------------
-- 5. Seed Market Listings (for /market dashboard & charts)
-- ----------------------------------------------------------------------------
INSERT INTO `market_listings` (`source`, `title`, `area`, `rent`, `bedrooms`, `bathrooms`, `size_sqft`, `furnished`, `listing_url`) VALUES
('Bikroy.com', 'Single Room Sublet Mirpur 10', 'Mirpur', 8000, 1, 1, 240, 'Furnished', NULL),
('Bikroy.com', '2 Bed Flat Mirpur 12', 'Mirpur', 17500, 2, 2, 900, 'Unfurnished', NULL),
('BDhousing.com', '3 Bed Family Flat Mirpur 11', 'Mirpur', 23500, 3, 2, 1200, 'Semi-Furnished', NULL),
('TheTolet.com', 'Bachelor 2 Bed Mirpur 2', 'Mirpur', 18500, 2, 2, 950, 'Unfurnished', NULL),
('Bikroy.com', 'Sublet Room Jigatola Dhanmondi', 'Dhanmondi', 10000, 1, 1, 250, 'Furnished', NULL),
('BDhousing.com', '2 Bed Apartment Dhanmondi 9/A', 'Dhanmondi', 30000, 2, 2, 1100, 'Semi-Furnished', NULL),
('TheTolet.com', '3 Bed Flat Dhanmondi 15', 'Dhanmondi', 42000, 3, 3, 1500, 'Semi-Furnished', NULL),
('Bikroy.com', 'Bachelor Room Uttara Sector 10', 'Uttara', 9000, 1, 1, 240, 'Furnished', NULL),
('BDhousing.com', '2 Bed Flat Uttara Sector 13', 'Uttara', 24000, 2, 2, 1050, 'Unfurnished', NULL),
('TheTolet.com', '3 Bed Apartment Uttara Sector 11', 'Uttara', 34000, 3, 3, 1450, 'Semi-Furnished', NULL),
('Bikroy.com', 'Sublet Seat Mohammadpur', 'Mohammadpur', 6500, 1, 1, 200, 'Unfurnished', NULL),
('BDhousing.com', '2 Bed Flat Tajmahal Road', 'Mohammadpur', 16500, 2, 2, 850, 'Unfurnished', NULL),
('TheTolet.com', '3 Bed Flat Mohammadpur Housing', 'Mohammadpur', 22500, 3, 2, 1150, 'Unfurnished', NULL),
('Bikroy.com', 'Student Seat Bashundhara Block D', 'Bashundhara', 7500, 1, 1, 220, 'Furnished', NULL),
('BDhousing.com', '3 Bed Flat Bashundhara Block C', 'Bashundhara', 32000, 3, 3, 1450, 'Semi-Furnished', NULL),
('BDhousing.com', '3 Bed Flat South Khulshi', 'Chattogram', 24000, 3, 2, 1400, 'Unfurnished', NULL),
('Bikroy.com', '2 Bed Family House Gazipur Sadar', 'Gazipur', 8500, 2, 1, 900, 'Unfurnished', NULL);

-- ----------------------------------------------------------------------------
-- 6. Seed Sample Requests, Review & Favorite (minimal, realistic)
-- ----------------------------------------------------------------------------
INSERT INTO `property_requests` (`id`, `listing_id`, `tenant_id`, `type`, `target_date`, `preferred_slot`, `number_of_visitors`, `offer_rent`, `message`, `status`) VALUES
(1, 1, 2, 'visit', '2026-12-31', '04:30 PM - 05:30 PM (Evening)', 2, NULL, 'Would like to inspect the flat with my classmate.', 'pending');

INSERT INTO `roommate_requests` (`sender_id`, `receiver_id`, `status`, `message`) VALUES
(2, 3, 'pending', 'Hi Sazzad, interested in sharing a flat in Mirpur.');

INSERT INTO `reviews` (`listing_id`, `user_id`, `rating`, `comment`, `pros`, `cons`) VALUES
(1, 2, 5, 'Calm location near Mirpur-10 metro station. Regular line gas and cooperative owner.', 'Near Metro, line gas', 'Gate locks at 11:30 PM');

INSERT INTO `favorites` (`user_id`, `listing_id`) VALUES
(2, 1);
