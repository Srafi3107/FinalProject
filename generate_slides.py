import sys
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

def create_presentation():
    prs = Presentation()
    # 16:9 widescreen layout
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    # Palette
    TEAL = RGBColor(13, 148, 136)       # #0d9488
    DARK_TEAL = RGBColor(15, 118, 110)  # #0f766e
    NAVY = RGBColor(15, 23, 42)         # #0f172a
    DARK_GRAY = RGBColor(51, 65, 85)    # #334155
    LIGHT_GRAY = RGBColor(100, 116, 139) # #64748b
    AMBER = RGBColor(245, 158, 11)      # #f59e0b
    BG_LIGHT = RGBColor(248, 250, 252)  # #f8fafc
    WHITE = RGBColor(255, 255, 255)
    CARD_BG = RGBColor(241, 245, 249)   # #f1f5f9
    BORDER_COL = RGBColor(226, 232, 240)

    blank_layout = prs.slide_layouts[6]

    def add_header(slide, title_text, category_text="HOMEMATCH • MID-PROJECT VIVA"):
        # Category pill
        pill = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(0.5), Inches(3.2), Inches(0.38))
        pill.fill.solid()
        pill.fill.fore_color.rgb = TEAL
        pill.line.color.rgb = TEAL
        tf = pill.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = category_text.upper()
        p.font.size = Pt(11)
        p.font.bold = True
        p.font.color.rgb = WHITE
        p.alignment = PP_ALIGN.CENTER

        # Title
        title_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.95), Inches(11.7), Inches(0.8))
        tf = title_box.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = title_text
        p.font.size = Pt(26)
        p.font.bold = True
        p.font.color.rgb = NAVY

    def add_card(slide, left, top, width, height, title, items, badge=""):
        shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
        shape.fill.solid()
        shape.fill.fore_color.rgb = CARD_BG
        shape.line.color.rgb = BORDER_COL
        shape.line.width = Pt(1.5)

        tb = slide.shapes.add_textbox(left + Inches(0.2), top + Inches(0.15), width - Inches(0.4), height - Inches(0.3))
        tf = tb.text_frame
        tf.word_wrap = True
        
        p = tf.paragraphs[0]
        p.text = title
        p.font.size = Pt(17)
        p.font.bold = True
        p.font.color.rgb = TEAL
        p.space_after = Pt(10)

        for item in items:
            p2 = tf.add_paragraph()
            p2.text = f"• {item}"
            p2.font.size = Pt(13)
            p2.font.color.rgb = DARK_GRAY
            p2.space_after = Pt(6)

    # -------------------------------------------------------------
    # SLIDE 1: Title Slide (Dark Theme)
    # -------------------------------------------------------------
    s1 = prs.slides.add_slide(blank_layout)
    bg1 = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(7.5))
    bg1.fill.solid()
    bg1.fill.fore_color.rgb = NAVY
    bg1.line.fill.background()

    # Title box
    tb = s1.shapes.add_textbox(Inches(1.0), Inches(1.6), Inches(11.333), Inches(4.5))
    tf = tb.text_frame
    tf.word_wrap = True

    p0 = tf.paragraphs[0]
    p0.text = "Dhaka Urban Housing & Flatmate Platform"
    p0.font.size = Pt(16)
    p0.font.bold = True
    p0.font.color.rgb = AMBER
    p0.space_after = Pt(12)

    p1 = tf.add_paragraph()
    p1.text = "HomeMatch — Mid-Project Progress"
    p1.font.size = Pt(40)
    p1.font.bold = True
    p1.font.color.rgb = WHITE
    p1.space_after = Pt(14)

    p2 = tf.add_paragraph()
    p2.text = "AI-Powered Housing & Roommate Matching Platform for Dhaka, Bangladesh"
    p2.font.size = Pt(20)
    p2.font.color.rgb = RGBColor(203, 213, 225)
    p2.space_after = Pt(30)

    p3 = tf.add_paragraph()
    p3.text = "Status: 50% Milestone Complete (Days 1–14 / Weeks 1 & 2 Finished)\nTechnologies: React 18 (Vite) • Express.js REST API • MySQL Relational Database • JWT Auth"
    p3.font.size = Pt(14)
    p3.font.color.rgb = RGBColor(148, 163, 184)

    # -------------------------------------------------------------
    # SLIDE 2: Problem Statement (Dhaka Context)
    # -------------------------------------------------------------
    s2 = prs.slides.add_slide(blank_layout)
    add_header(s2, "The Urban Rental Crisis in Dhaka City")

    add_card(s2, Inches(0.8), Inches(1.8), Inches(3.6), Inches(5.0),
             "1. Middleman Exploitation",
             [
                 "Informal brokers (dalals) demand 30%–50% commission on the first month's rent.",
                 "High upfront friction for undergrad students and fresh job holders.",
                 "Zero accountability or dispute resolution after keys are handed over."
             ])

    add_card(s2, Inches(4.8), Inches(1.8), Inches(3.6), Inches(5.0),
             "2. Severe Roommate Friction",
             [
                 "Roommates recruited via unverified Facebook groups.",
                 "Clashing habits over smoking, cleanliness, prayer times, and sleeping routines.",
                 "High rate of messy mid-semester move-outs and rent defaults."
             ])

    add_card(s2, Inches(8.8), Inches(1.8), Inches(3.6), Inches(5.0),
             "3. Information Asymmetry",
             [
                 "Scanty details and hidden utility charges (gas cylinders, lift generators).",
                 "Stigma and arbitrary restrictions against bachelor and student tenants.",
                 "Hours wasted commuting across congested Dhaka traffic for physical inspections."
             ])

    # -------------------------------------------------------------
    # SLIDE 3: Proposed Solution
    # -------------------------------------------------------------
    s3 = prs.slides.add_slide(blank_layout)
    add_header(s3, "The HomeMatch Platform Solution")

    add_card(s3, Inches(0.8), Inches(1.8), Inches(5.6), Inches(2.4),
             "Direct Landlord Marketplace",
             [
                 "100% zero broker fee direct connection between owners and tenants.",
                 "Student ID and National NID verification badges."
             ])

    add_card(s3, Inches(6.8), Inches(1.8), Inches(5.6), Inches(2.4),
             "Dhaka Hyperlocal Search Engine",
             [
                 "Filter by specific Dhaka hubs (Mirpur, Dhanmondi, Uttara, Bashundhara).",
                 "Explicit Bachelor, Student Mess, and Female Sublet accommodation filters."
             ])

    add_card(s3, Inches(0.8), Inches(4.5), Inches(5.6), Inches(2.4),
             "5-Factor Quantitative Lifestyle Matching",
             [
                 "Captures weighted habits (Smoking 30%, Cleanliness 25%, Sleep 20%, etc.).",
                 "Eliminates lifestyle clashes before signing rental agreements."
             ])

    add_card(s3, Inches(6.8), Inches(4.5), Inches(5.6), Inches(2.4),
             "Integrated Visit & Rent Management",
             [
                 "Schedule in-person visits tailored around Dhaka traffic and prayer times.",
                 "Submit formal monthly rent proposals with instant landlord notifications."
             ])

    # -------------------------------------------------------------
    # SLIDE 4: System Architecture
    # -------------------------------------------------------------
    s4 = prs.slides.add_slide(blank_layout)
    add_header(s4, "Full-Stack System Architecture")

    add_card(s4, Inches(0.8), Inches(1.8), Inches(3.6), Inches(5.0),
             "Client Tier (Frontend)",
             [
                 "React 18 with Vite high-speed bundler.",
                 "React Router v6 declarative routing.",
                 "Axios HTTP client with JWT interceptors.",
                 "Defensive Service Layer with automatic offline mock fallback.",
                 "Chart.js data visualizers."
             ])

    add_card(s4, Inches(4.8), Inches(1.8), Inches(3.6), Inches(5.0),
             "Application Tier (Backend)",
             [
                 "Node.js + Express.js modular REST API.",
                 "Stateless JWT authentication (7-day validity).",
                 "Bcrypt password hashing (10 salt rounds).",
                 "Multer multi-image upload with disk sanitization.",
                 "Role-based middleware (verifyToken, requireRole)."
             ])

    add_card(s4, Inches(8.8), Inches(1.8), Inches(3.6), Inches(5.0),
             "Data Tier (Storage)",
             [
                 "MySQL 8.0 relational database engine.",
                 "mysql2/promise connection pooling.",
                 "ACID transactional integrity on listings.",
                 "Foreign key cascade deletion constraints.",
                 "Static photo directory (/uploads/listings/)."
             ])

    # -------------------------------------------------------------
    # SLIDE 5: Relational Database Schema
    # -------------------------------------------------------------
    s5 = prs.slides.add_slide(blank_layout)
    add_header(s5, "Relational Database Design (MySQL 8.0)")

    add_card(s5, Inches(0.8), Inches(1.8), Inches(5.6), Inches(5.0),
             "Core Entity Relational Tables",
             [
                 "users: ID, role (tenant/owner/admin), email, phone, hashed password, verification info.",
                 "tenant_profiles: Target budget, preferred areas (JSON), 5 lifestyle scores, bio.",
                 "listings: Area, rent, deposit months, service charge, beds, baths, size, facility flags.",
                 "listing_images: Listing ID, sanitized image URL, is_cover primary photo flag.",
                 "property_requests: Visit dates, preferred slots, offered rent, applicant count, status."
             ])

    add_card(s5, Inches(6.8), Inches(1.8), Inches(5.6), Inches(5.0),
             "Platform Features & Integrity",
             [
                 "favorites: Composite unique key (user_id, listing_id) for instant property bookmarking.",
                 "roommate_requests: Direct peer-to-peer connection invitations with status tracking.",
                 "reviews: 1-to-5 star ratings, pros & cons, timestamped feedback.",
                 "reports: Flagging system for spam listings and user conduct.",
                 "market_listings: Scraped market dataset for comparative rental price intelligence."
             ])

    # -------------------------------------------------------------
    # SLIDE 6: Week 1 Completed Deliverables
    # -------------------------------------------------------------
    s6 = prs.slides.add_slide(blank_layout)
    add_header(s6, "Week 1: Frontend Engineering & UI/UX")

    add_card(s6, Inches(0.8), Inches(1.8), Inches(5.6), Inches(2.4),
             "Design System & Landing Page",
             [
                 "Dhaka color palette: Teal primary (#0d9488) & Amber secondary (#f97316).",
                 "Interactive Hero with area quick-selector and budget slider.",
                 "4-step 'How It Works' guide and trust features."
             ])

    add_card(s6, Inches(6.8), Inches(1.8), Inches(5.6), Inches(2.4),
             "Interactive Listings Catalog",
             [
                 "Multi-criteria filter sidebar: rent slider (up to ৳60k), beds, amenities.",
                 "Live search query matching synchronized with browser URL parameters.",
                 "Full listing details page with photo gallery thumbnails."
             ])

    add_card(s6, Inches(0.8), Inches(4.5), Inches(5.6), Inches(2.4),
             "Dual Role Dashboards",
             [
                 "Tenant Dashboard: Housing preferences, lifestyle weights, profile view.",
                 "Owner Dashboard: Property inventory table, vacancy toggles, request feeds."
             ])

    add_card(s6, Inches(6.8), Inches(4.5), Inches(5.6), Inches(2.4),
             "Smart Calculation Utilities",
             [
                 "Dhaka Rent Split Calculator supporting unequal room sizes and attached baths.",
                 "Favorites bookmarked collection with area filtering."
             ])

    # -------------------------------------------------------------
    # SLIDE 7: Week 2 - Backend & Authentication
    # -------------------------------------------------------------
    s7 = prs.slides.add_slide(blank_layout)
    add_header(s7, "Week 2: Backend Architecture & REST APIs")

    add_card(s7, Inches(0.8), Inches(1.8), Inches(5.6), Inches(5.0),
             "Authentication & Security Pipeline",
             [
                 "POST /api/auth/register: Role assignment, BD mobile number regex validation.",
                 "POST /api/auth/login: Bcrypt credential verification + 7-day signed JWT tokens.",
                 "GET /api/auth/me: Instant session re-hydration on browser refresh.",
                 "verifyToken Middleware: Enforces authorization headers, rejects suspended users.",
                 "requireRole Middleware: Restricts privileged endpoints to owners or admins."
             ])

    add_card(s7, Inches(6.8), Inches(1.8), Inches(5.6), Inches(5.0),
             "Robust API Gateway Architecture",
             [
                 "CORS configured for secure development and cross-origin communication.",
                 "Static file server serving /uploads directory directly.",
                 "Global centralized error handler standardizing JSON error outputs.",
                 "404 route fallback handler for unmapped endpoints.",
                 "Database connection pool health check endpoint (GET /api/health)."
             ])

    # -------------------------------------------------------------
    # SLIDE 8: Week 2 - Listings & Uploads
    # -------------------------------------------------------------
    s8 = prs.slides.add_slide(blank_layout)
    add_header(s8, "Property Listings & Photo Upload Pipeline")

    add_card(s8, Inches(0.8), Inches(1.8), Inches(5.6), Inches(5.0),
             "Transactional Listing Creation",
             [
                 "POST /api/listings: Protected endpoint for owners and admins.",
                 "Multer Middleware: Disk storage sanitization (listing-<ts>-<rand>.<ext>).",
                 "File constraints: Max 5 photos, 5MB each, JPEG/PNG/WebP only.",
                 "Database Transactions: Atomically writes to listings and listing_images.",
                 "Rollback protection: Completely prevents orphaned images upon database errors."
             ])

    add_card(s8, Inches(6.8), Inches(1.8), Inches(5.6), Inches(5.0),
             "Search, Pagination & Owner Controls",
             [
                 "GET /api/listings: Multi-attribute filtering (area, budget, beds, amenities).",
                 "JSON_CONTAINS querying for bachelor/student/family categories.",
                 "Server-side pagination: Calculates totalPages, hasNextPage, offset.",
                 "GET /api/listings/my-listings: Fast owner dashboard inventory retrieval.",
                 "PATCH /api/listings/:id/status: 1-click toggling between Available and Rented."
             ])

    # -------------------------------------------------------------
    # SLIDE 9: Tenant Profiles & 5 Lifestyle Weights
    # -------------------------------------------------------------
    s9 = prs.slides.add_slide(blank_layout)
    add_header(s9, "Tenant Profiling & 5 Lifestyle Dimensions")

    add_card(s9, Inches(0.8), Inches(1.8), Inches(5.6), Inches(5.0),
             "5 Weighted Compatibility Dimensions",
             [
                 "1. Smoking Habit (30% weight): Non-smoker, occasional balcony, smoker friendly.",
                 "2. Cleanliness Scale (25% weight): 1 (casual) to 5 (spotless daily) scale.",
                 "3. Sleep & Quiet Hours (20% weight): Early bird (<11 PM), normal, night owl (>1 AM).",
                 "4. Cooking Routine (10% weight): Mess meal/dine out, occasional, daily home cooking.",
                 "5. Outside Guests & Gender (15% weight): No guests, weekends only, flexible."
             ])

    add_card(s9, Inches(6.8), Inches(1.8), Inches(5.6), Inches(5.0),
             "Completeness Engine & Preferences APIs",
             [
                 "Dynamic Profile Completeness: Algorithmic calculation (0–100%) across 10 fields.",
                 "PUT /api/tenant/preferences: Saves budget, room type, preferred areas.",
                 "PUT /api/tenant/lifestyle: Updates quantitative habits for AI vectorization.",
                 "PUT /api/tenant/personal: Updates university, occupation, bio, and contacts.",
                 "Favorites APIs: GET, POST, DELETE /api/favorites for bookmarked homes."
             ])

    # -------------------------------------------------------------
    # SLIDE 10: In-Person Visits & Rent Applications
    # -------------------------------------------------------------
    s10 = prs.slides.add_slide(blank_layout)
    add_header(s10, "In-Person Visits & Rent Application Flow")

    add_card(s10, Inches(0.8), Inches(1.8), Inches(5.6), Inches(5.0),
             "Visit Scheduling (Day 14 Feature)",
             [
                 "Targeted for Dhaka realities: Avoids heavy traffic and prayer conflicts.",
                 "4 Dedicated Time Slots: Morning, Afternoon, Evening, After Maghrib.",
                 "Visitor count tracking (1 to 3+ persons for roommates/family).",
                 "Direct note dispatch to landlord with instant phone verification.",
                 "Integrated modal trigger on property details page (VisitModal.jsx)."
             ])

    add_card(s10, Inches(6.8), Inches(1.8), Inches(5.6), Inches(5.0),
             "Formal Rent Proposals & Management",
             [
                 "Rent Application Mode: Propose custom monthly rent and move-in date.",
                 "Owner Dashboard Review: Landlord views applicant NID badge, phone, and note.",
                 "1-Click Decisions: Accept or decline inquiries directly from the portal.",
                 "Tenant Tracking Portal: 'My Visit Requests' tab in TenantDashboard.",
                 "PATCH /api/requests/:id/status: Real-time database status transitions."
             ])

    # -------------------------------------------------------------
    # SLIDE 11: Verification & Defensive Engineering
    # -------------------------------------------------------------
    s11 = prs.slides.add_slide(blank_layout)
    add_header(s11, "System Verification & Defensive Engineering")

    add_card(s11, Inches(0.8), Inches(1.8), Inches(5.6), Inches(5.0),
             "Production Build & Code Quality",
             [
                 "Vite production build: 165 modules compiled in 5.48s with ZERO errors.",
                 "Node.js syntax check: 100% clean check across all models, controllers, routes.",
                 "Database referential integrity: Cascading deletes prevent orphaned foreign keys.",
                 "Strict input validation: Area enums, positive rent integers, phone formats.",
                 "Atomic SQL transactions with connection rollback handling."
             ])

    add_card(s11, Inches(6.8), Inches(1.8), Inches(5.6), Inches(5.0),
             "Viva Safety: Offline Fallback Architecture",
             [
                 "Client-side services implement transparent try/catch wrappers.",
                 "If MySQL server or Express port 5000 is offline during evaluation:",
                 "• listingService gracefully renders pre-seeded Dhaka apartments.",
                 "• tenantService loads and mutates localStorage profile cache.",
                 "• requestService saves new visit schedules into local storage cache.",
                 "Guarantees 100% crash-free interactive demonstration during presentation."
             ])

    # -------------------------------------------------------------
    # SLIDE 12: Next Steps (Weeks 3 & 4) & Conclusion
    # -------------------------------------------------------------
    s12 = prs.slides.add_slide(blank_layout)
    add_header(s12, "Next Steps: AI Matching & Final Viva Roadmap")

    add_card(s12, Inches(0.8), Inches(1.8), Inches(5.6), Inches(5.0),
             "Week 3 (Oct 18–24): AI Algorithms",
             [
                 "Day 15: Weighted Cosine Similarity & K-Nearest Neighbors (KNN) algorithm.",
                 "Day 16: Multi-attribute compatibility percentage breakdown matrix.",
                 "Day 17: Content-based recommendation engine for Dhaka rental listings.",
                 "Day 18: Peer-to-peer roommate requests and connection messaging.",
                 "Day 19: Ratings and user review system."
             ])

    add_card(s12, Inches(6.8), Inches(1.8), Inches(5.6), Inches(5.0),
             "Week 4 (Oct 25–31): Analytics & Viva",
             [
                 "Day 20: Rental market scraper dataset (Bikroy & bdHousing).",
                 "Day 21: Machine Learning Rent Prediction Model (detects overpriced flats).",
                 "Day 22: Dhaka Rental Market Analytics Dashboard (Chart.js visualizations).",
                 "Day 23: System Administrator Moderation Portal.",
                 "Day 24–28: End-to-end testing, final presentation, and viva defence."
             ])

    # Save presentation
    output_path = r"d:\final projecty\HomeMatch_MidProject_Presentation.pptx"
    prs.save(output_path)
    print(f"Presentation saved successfully to: {output_path}")

if __name__ == "__main__":
    create_presentation()
