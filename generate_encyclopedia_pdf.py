import os
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, PageBreak
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super(NumberedCanvas, self).showPage()
        super(NumberedCanvas, self).save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont("Helvetica", 8.5)
        self.setFillColor(colors.HexColor("#64748b"))
        
        # Header (Pages > 1)
        if self._pageNumber > 1:
            self.drawString(54, 11 * inch - 36, "HomeMatch — Complete Codebase File-by-File Encyclopedia")
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.5)
            self.line(54, 11 * inch - 40, 8.5 * inch - 54, 11 * inch - 40)

        # Footer
        page_str = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(8.5 * inch - 54, 28, page_str)
        self.drawString(54, 28, "HomeMatch Project Documentation • Complete Architecture Reference")
        self.setStrokeColor(colors.HexColor("#cbd5e1"))
        self.setLineWidth(0.5)
        self.line(54, 38, 8.5 * inch - 54, 38)
        
        self.restoreState()

def build_pdf(filename="HomeMatch_Complete_File_Encyclopedia.pdf"):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=50,
        bottomMargin=50
    )

    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=colors.HexColor('#0f172a'),
        spaceAfter=3
    )

    subtitle_style = ParagraphStyle(
        'DocSub',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#0d9488'),
        spaceAfter=12
    )

    h1_style = ParagraphStyle(
        'H1_Custom',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=colors.HexColor('#0f172a'),
        spaceBefore=12,
        spaceAfter=6,
        keepWithNext=True
    )

    table_header = ParagraphStyle(
        'TH',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11,
        textColor=colors.white
    )

    cell_name = ParagraphStyle(
        'CellName',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10.5,
        textColor=colors.HexColor('#0f766e')
    )

    cell_desc = ParagraphStyle(
        'CellDesc',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=10.5,
        textColor=colors.HexColor('#334155')
    )

    story = []

    # Title Banner
    story.append(Paragraph("HomeMatch — Complete File-by-File Encyclopedia", title_style))
    story.append(Paragraph("Comprehensive Technical Reference Explaining the Exact Role of Every Single File in the Codebase", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#0d9488'), spaceBefore=0, spaceAfter=8))

    def make_section(title, file_list):
        story.append(Paragraph(title, h1_style))
        table_rows = [[
            Paragraph("File Path / Name", table_header),
            Paragraph("Primary Role & Internal Coding Logic", table_header)
        ]]
        for fpath, desc in file_list:
            table_rows.append([
                Paragraph(f"<b>{fpath}</b>", cell_name),
                Paragraph(desc, cell_desc)
            ])
        
        t = Table(table_rows, colWidths=[2.6 * inch, 4.4 * inch])
        t.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#0d9488')),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('VALIGN', (0, 0), (-1, -1), 'TOP'),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
            ('TOPPADDING', (0, 0), (-1, -1), 3),
            ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#cbd5e1')),
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#f8fafc')])
        ]))
        story.append(t)
        story.append(Spacer(1, 8))

    # 1. Database
    make_section("1. Database Architecture (database/)", [
        ("database/schema.sql", "Defines the 10 normalized relational tables in MySQL (users, tenant_profiles, listings, listing_images, property_requests, favorites, roommate_requests, reviews, reports, market_listings) with foreign keys and unique constraints."),
        ("database/seed.sql", "Seeds realistic Dhaka test data: admin, student tenants (NSU/BRACU), verified landlords, 10 Dhaka properties with photo galleries, visit requests, and scraped records from Bikroy, bdHousing, and Rents.com.bd.")
    ])

    # 2. Backend Config & Middlewares
    make_section("2. Backend Bootstrap, Config & Middleware (backend/src/)", [
        ("backend/.env", "Stores private environment secrets: port 5000, JWT secret, 7-day token expiry, and MySQL host/user/password/database credentials."),
        ("backend/.env.example", "Template showing required environment keys for fresh setup without exposing real passwords."),
        ("backend/package.json", "Node.js manifest defining backend dependencies (express, mysql2, bcrypt, jsonwebtoken, multer, cors, dotenv) and dev scripts."),
        ("backend/src/server.js", "Express entrypoint. Configures CORS, JSON parsers, static photo server (/uploads), health and API routes, and 404/global error handlers."),
        ("backend/src/config/db.js", "Creates and exports the mysql2/promise connection pool (limit 10). Includes testConnection() to verify DB status gracefully."),
        ("backend/src/middleware/authMiddleware.js", "verifyToken middleware. Parses Authorization: Bearer <token>, verifies signature, confirms user is active, and attaches req.user."),
        ("backend/src/middleware/roleMiddleware.js", "requireRole('owner', 'admin') higher-order middleware restricting privileged endpoints; returns 403 Forbidden to unauthorized roles."),
        ("backend/src/middleware/uploadMiddleware.js", "Multer disk storage in uploads/listings/. Generates unique filenames (listing-<ts>-<rand>.<ext>), limits to 5 photos (max 5MB, JPEG/PNG/WebP)."),
        ("backend/src/middleware/validateAuth.js", "Validates registration inputs: email regex, password minimum 6 chars, and BD mobile number format (01XXXXXXXXX)."),
        ("backend/src/middleware/validateListing.js", "Validates property creation inputs: title length, Dhaka area enums, minimum rent of ৳1,000, and positive floor size."),
        ("backend/src/middleware/errorHandler.js", "Central error handler formatting unhandled exceptions into structured JSON, plus notFoundHandler returning clean 404 responses.")
    ])

    # 3. Backend Models
    make_section("3. Backend Data Models & SQL Transactions (backend/src/models/)", [
        ("backend/src/models/userModel.js", "Manages user table queries: registration insertion, lookup by email, and fetching safe user profiles excluding passwords."),
        ("backend/src/models/listingModel.js", "Property queries. Features SQL transactions (beginTransaction/commit/rollback) for listings+photos, JSON_CONTAINS search, and server-side pagination."),
        ("backend/src/models/tenantProfileModel.js", "Manages tenant_profiles joined with users. Computes 0-100% completeness mathematically, auto-creates default profiles, and updates preferences/habits."),
        ("backend/src/models/favoriteModel.js", "Manages favorites table joined with listings and cover images; prevents duplicate bookmarks using unique composite constraints."),
        ("backend/src/models/requestModel.js", "Queries property_requests for visits and rent proposals; prevents owner self-booking, and handles status updates (pending/accepted/rejected).")
    ])

    # 4. Backend Controllers & Routes
    make_section("4. Backend Controllers & API Routes (backend/src/)", [
        ("backend/src/controllers/authController.js", "HTTP handlers for /api/auth: register (bcrypt 10 rounds), login (password compare and 7-day JWT signing), and getMe (session hydration)."),
        ("backend/src/controllers/listingController.js", "Handlers for property actions: search results, single listing view, creating listings with Multer photos, editing, deleting, status toggle."),
        ("backend/src/controllers/tenantController.js", "Handlers for /api/tenant: returns tenant profile with completeness score, and updates housing preferences, lifestyle habits, and personal bio."),
        ("backend/src/controllers/favoriteController.js", "Handlers for /api/favorites: returns user bookmarked properties, returns array of favorite IDs for rapid UI sync, adds, and removes favorites."),
        ("backend/src/controllers/requestController.js", "Handlers for /api/requests: submits visit schedules or rent proposals, returns tenant/owner inquiries, and updates status."),
        ("backend/src/routes/authRoutes.js", "Express router mapping /register, /login, and /me to authController."),
        ("backend/src/routes/healthRoutes.js", "Express router exposing GET /health and GET /api/health returning server uptime and MySQL status."),
        ("backend/src/routes/listingRoutes.js", "Express router mapping public search/details endpoints and protected owner listing management endpoints."),
        ("backend/src/routes/tenantRoutes.js", "Express router mapping protected tenant endpoints /profile, /preferences, /lifestyle, and /personal."),
        ("backend/src/routes/favoriteRoutes.js", "Express router mapping protected bookmarking endpoints GET /, GET /ids, POST /:listingId, DELETE /:listingId."),
        ("backend/src/routes/requestRoutes.js", "Express router mapping protected request endpoints POST /, GET /my-requests, GET /owner-requests, PATCH /:id/status.")
    ])

    # 5. Frontend Config & Services
    make_section("5. Frontend Config, Services & Contexts (frontend/src/)", [
        ("frontend/index.html", "HTML shell containing #root mount point, Google Fonts, and viewport meta tags."),
        ("frontend/vite.config.js", "Vite build tool configuration enabling React plugin and dev server on port 3000."),
        ("frontend/src/main.jsx", "Client entrypoint rendering <App /> into root DOM using ReactDOM.createRoot."),
        ("frontend/src/App.jsx", "Main React Router setup defining all routes and wrapping the tree with AuthProvider, FavoritesProvider, and ToastProvider."),
        ("frontend/src/styles/variables.css", "Design tokens: Dhaka colors (Teal #0d9488, Amber #f97316, Navy #0f172a), font stacks, radius, and shadows."),
        ("frontend/src/styles/global.css", "Global reset, typography, responsive grid utilities, container bounds, button variants, and form inputs."),
        ("frontend/src/services/api.js", "Central Axios instance injecting Bearer tokens on outgoing requests and catching 401 token expirations."),
        ("frontend/src/services/authService.js", "Client helper functions for login, register, and session validation."),
        ("frontend/src/services/listingService.js", "Property API service with defensive try/catch fallback to mockData if server is offline."),
        ("frontend/src/services/tenantService.js", "Tenant profile/preferences service with local storage caching fallback."),
        ("frontend/src/services/favoriteService.js", "Favorites synchronization service with local storage bookmark fallback."),
        ("frontend/src/services/requestService.js", "Visit and rent application service with local storage inquiry cache fallback."),
        ("frontend/src/context/AuthContext.jsx", "React context managing authentication state, token storage, and role flags (isTenant, isOwner, isAdmin)."),
        ("frontend/src/context/FavoritesContext.jsx", "React context managing saved property IDs, syncing with API and updating heart UI state."),
        ("frontend/src/context/ToastContext.jsx", "Provides global floating alert toast notifications (showSuccess, showInfo, showError)."),
        ("frontend/src/context/Toast.css", "Styles and slide-in animations for floating toast notifications."),
        ("frontend/src/data/mockData.js", "Comprehensive offline dataset containing 10 realistic Dhaka flats, roommate profiles, and 3-portal market stats.")
    ])

    # 6. Frontend Components
    make_section("6. Frontend Components (frontend/src/components/)", [
        ("frontend/src/components/Navbar.jsx & .css", "Sticky header navigation displaying brand logo, links, role-specific dashboard link, and mobile toggle drawer."),
        ("frontend/src/components/Footer.jsx & .css", "Footer with Dhaka area tags, trust features, student safety notes, and project attribution."),
        ("frontend/src/components/ListingCard.jsx & .css", "Property card showing photos, rent badge, area, specs, bachelor tags, and heart bookmark toggle."),
        ("frontend/src/components/FilterSidebar.jsx & .css", "Multi-criteria filter sidebar: rent slider, area select, beds, bachelor/family, facilities, and mobile drawer."),
        ("frontend/src/components/VisitModal.jsx & .css", "Polymorphic modal for scheduling physical visits (Dhaka time slots) or submitting formal rent offers."),
        ("frontend/src/components/ProtectedRoute.jsx", "Route guard checking authentication and required roles; redirects unauthorized users to /login."),
        ("frontend/src/components/RoommateCard.jsx & .css", "Profile card displaying roommate compatibility score, university, habits summary, and connect button."),
        ("frontend/src/components/RentSplitCalculator.jsx & .css", "Calculator embedded in listing details computing rent split based on room size and attached baths."),
        ("frontend/src/components/StarRating.jsx & .css", "Visual 1-5 gold star rating component with average score display."),
        ("frontend/src/components/ReviewsList.jsx & .css", "Displays tenant reviews, star ratings, and pros/cons tags for properties."),
        ("frontend/src/components/common/Button.jsx & .css", "Reusable button supporting variants (primary, secondary, outline, ghost), sizes, and loading spinners."),
        ("frontend/src/components/common/Input.jsx & .css", "Reusable input with label, error display, required markers, and password toggle."),
        ("frontend/src/components/common/LoadingState.jsx & .css", "Centered animated spinner with customizable loading text."),
        ("frontend/src/components/common/EmptyState.jsx & .css", "Standard empty card with icon, title, message, and call-to-action button."),
        ("frontend/src/components/dashboard/TenantProfileView.jsx", "Renders tenant header, student/NID verification badge, and visual completeness progress bar."),
        ("frontend/src/components/dashboard/HousingPreferencesForm.jsx", "Interactive form with budget slider, Dhaka area multi-select chips, and amenities checkboxes."),
        ("frontend/src/components/dashboard/LifestyleHabitsForm.jsx", "Form capturing 5 weighted lifestyle dimensions: Smoking (30%), Cleanliness (25%), Sleep (20%), etc."),
        ("frontend/src/components/dashboard/RecommendedHouses.jsx", "Displays AI-matched properties filtered to match tenant housing preferences."),
        ("frontend/src/components/dashboard/TenantRequestsList.jsx", "Displays tenant outgoing visit requests and rent applications with status badges and cancel button."),
        ("frontend/src/components/owner/MyListingsTable.jsx", "Landlord property inventory table with edit/delete buttons and 1-click vacancy toggle."),
        ("frontend/src/components/owner/AddListingForm.jsx", "Form for landlords to publish new properties with specs and multi-photo uploads."),
        ("frontend/src/components/owner/EditListingModal.jsx", "Modal popup allowing landlords to update rent, description, and specs of existing properties."),
        ("frontend/src/components/owner/RequestsList.jsx", "Landlord incoming inquiry stream with applicant details and 1-click Accept / Decline buttons."),
        ("frontend/src/components/admin/ListingApprovalTable.jsx", "Admin moderation table to review and approve/reject pending public property submissions."),
        ("frontend/src/components/admin/UsersTable.jsx", "Admin management table to view registered users and suspend/unsuspend accounts."),
        ("frontend/src/components/admin/ReportsTable.jsx", "Admin queue to review user reports on spam or fraudulent listings.")
    ])

    # 7. Frontend Pages
    make_section("7. Frontend Page Views (frontend/src/pages/)", [
        ("frontend/src/pages/Home.jsx & .css", "Main landing page with Dhaka hero quick-search, 4-step user guide, trust badges, and feature grid."),
        ("frontend/src/pages/Listings.jsx & .css", "Public catalog combining search bar, filter sidebar, live count, sorting, and pagination controls."),
        ("frontend/src/pages/ListingDetails.jsx & .css", "Comprehensive single listing view with gallery, specs, amenities, owner contact card, and modal triggers."),
        ("frontend/src/pages/TenantDashboard.jsx & .css", "Tenant command center with tabs for overview, recommended houses, housing needs, habits, and visit inquiries."),
        ("frontend/src/pages/OwnerDashboard.jsx & .css", "Landlord portal with quick stats (vacancies, pending visits), inventory table, and incoming tenant requests."),
        ("frontend/src/pages/Favorites.jsx & .css", "Displays saved properties with neighborhood area filters and a clear-all button."),
        ("frontend/src/pages/MarketDashboard.jsx & .css", "Chart.js analytics comparing rental prices from Bikroy.com, bdHousing.com, and Rents.com.bd."),
        ("frontend/src/pages/Roommates.jsx & .css", "AI roommate discovery page displaying compatible flatmates, match filters, and connection requests."),
        ("frontend/src/pages/Login.jsx", "Authentication view with email/password inputs, demo account login shortcuts, and error alerts."),
        ("frontend/src/pages/Register.jsx", "Multi-role registration view with role switcher (Tenant vs Landlord) and BD phone validation."),
        ("frontend/src/pages/Auth.css", "Unified styles for login and registration cards, demo pills, and error validation rings."),
        ("frontend/src/pages/AdminDashboard.jsx & .css", "System administrator portal with platform overview metrics and moderation queues."),
        ("frontend/src/pages/NotFound.jsx & .css", "Dhaka-themed 404 page ('Lost in Dhaka? Flat Not Found') with quick neighborhood links.")
    ])

    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Encyclopedia PDF successfully created: {filename}")

if __name__ == "__main__":
    build_pdf(r"d:\final projecty\HomeMatch_Complete_File_Encyclopedia.pdf")
