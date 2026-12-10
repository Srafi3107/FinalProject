import os
import sys
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, PageBreak, KeepTogether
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
            self.drawString(54, 11 * inch - 36, "HomeMatch — Master Viva Questions & Model Answers Bank")
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.5)
            self.line(54, 11 * inch - 40, 8.5 * inch - 54, 11 * inch - 40)

        # Footer
        page_str = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(8.5 * inch - 54, 28, page_str)
        self.drawString(54, 28, "HomeMatch Final Year Project Viva Preparation Guide")
        self.setStrokeColor(colors.HexColor("#cbd5e1"))
        self.setLineWidth(0.5)
        self.line(54, 38, 8.5 * inch - 54, 38)
        
        self.restoreState()

def build_questions_pdf(filename="HomeMatch_Viva_Master_Questions_Bank.pdf"):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=48,
        bottomMargin=48
    )

    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        textColor=colors.HexColor('#0f172a'),
        spaceAfter=3
    )

    subtitle_style = ParagraphStyle(
        'DocSub',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13,
        textColor=colors.HexColor('#0d9488'),
        spaceAfter=10
    )

    cat_style = ParagraphStyle(
        'Category_Heading',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=colors.HexColor('#0f766e'),
        spaceBefore=10,
        spaceAfter=4,
        keepWithNext=True
    )

    q_style = ParagraphStyle(
        'Question_Style',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=12,
        textColor=colors.HexColor('#0f172a'),
        spaceBefore=4,
        spaceAfter=1,
        keepWithNext=True
    )

    a_style = ParagraphStyle(
        'Answer_Style',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        textColor=colors.HexColor('#334155'),
        spaceAfter=6
    )

    code_box_style = ParagraphStyle(
        'Code_Box',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=8,
        leading=10,
        textColor=colors.HexColor('#0f172a'),
        spaceAfter=4
    )

    story = []

    # Title Banner
    story.append(Paragraph("HomeMatch — Master Viva Questions & Model Answers Bank", title_style))
    story.append(Paragraph("Comprehensive Technical Reference with 30 High-Yield Viva Questions Across 5 Core Domains", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#0d9488'), spaceBefore=0, spaceAfter=8))

    categories = [
        ("Category 1: Hands-on Live Code Modifications (Examiner Favorites)", [
            ("Q1: Can you add a new Dhaka area to the dropdown (e.g. 'Wari' or 'Khilgaon')?",
             "<b>File:</b> frontend/src/data/mockData.js<br/>"
             "<b>Action:</b> Look at Line 3 (export const DHAKA_AREAS = [...]). Add 'Wari' into the array. Press Ctrl+S. Vite hot-reloads instantly, and it immediately appears on the homepage quick-search, listing filters, and tenant preferences chips."),

            ("Q2: Can you change the platform brand name or navbar logo text?",
             "<b>File:</b> frontend/src/components/Navbar.jsx<br/>"
             "<b>Action:</b> Search for 'logo-text' and HomeMatch. Change 'HomeMatch' to any requested title (e.g. 'DhakaShelter'). It updates the sticky header across all routes in under a second."),

            ("Q3: Can you change the primary theme color from Teal to Royal Blue or Purple?",
             "<b>File:</b> frontend/src/styles/variables.css<br/>"
             "<b>Action:</b> Line 7: Change '--primary: #0d9488;' to '--primary: #2563eb;' (Royal Blue). Because the app uses CSS variables, every button, active tab, badge, and slider throughout the entire application updates color immediately."),

            ("Q4: Can you change the rent slider maximum range from ৳50,000 to ৳100,000?",
             "<b>File:</b> frontend/src/components/FilterSidebar.jsx (or HousingPreferencesForm.jsx)<br/>"
             "<b>Action:</b> Search for range slider input. Change max from 50000 to 100000 and step from 1000 to 5000."),

            ("Q5: Can you add a 5th time slot to the visit modal (e.g. 'Night 8:30 PM')?",
             "<b>File:</b> frontend/src/components/VisitModal.jsx<br/>"
             "<b>Action:</b> Line 6: Look for 'const TIME_SLOTS = [...]'. Add: '08:30 PM - 09:30 PM (Night Inspection)'. It instantly appears inside the visit scheduling dropdown."),

            ("Q6: Can you change password validation from minimum 6 chars to 8 chars?",
             "<b>File:</b> frontend/src/pages/Register.jsx and Login.jsx<br/>"
             "<b>Action:</b> Look for 'formData.password.length < 6'. Change the condition to '< 8' and update the error text to 'Password must be at least 8 characters.'")
        ]),

        ("Category 2: Database Internals & SQL Engineering", [
            ("Q7: Why did you choose MySQL instead of MongoDB (MERN)?",
             "<b>Answer:</b> Rental data is fundamentally relational: a Listing belongs to an Owner; child Photos belong to a Listing; Requests and Favorites are join tables between Tenants and Properties. MySQL guarantees ACID transactions—when inserting a property with multiple photos, we use 'beginTransaction()' so that if child photo insertion fails, the listing is rolled back, preventing orphaned records. MySQL also provides indexing on numeric ranges (rent, size) and foreign key cascades."),

            ("Q8: How do you search array fields like 'bachelor' or 'student' in MySQL?",
             "<b>Answer:</b> We store them as JSON columns in MySQL (tenant_type). Rather than using slow SQL LIKE '%bachelor%' wildcards which cause false-positive substring matches and break indexes, we use MySQL's native JSON function: 'WHERE JSON_CONTAINS(tenant_type, JSON_QUOTE(?))'. This executes directly on structured JSON arrays with high performance."),

            ("Q9: What is the purpose of the composite unique index in the favorites table?",
             "<b>Answer:</b> In schema.sql, we defined 'UNIQUE KEY uq_user_favorite (user_id, listing_id)'. This database engine constraint physically guarantees a user can never bookmark the same property twice, making heart-toggles idempotent even under rapid double-clicking."),

            ("Q10: What does 'ON DELETE CASCADE' do in your foreign keys?",
             "<b>Answer:</b> It automatically preserves referential integrity. In listing_images and property_requests, foreign keys point to listings(id) ON DELETE CASCADE. If an owner deletes a flat, MySQL automatically deletes all associated photos and visit requests without needing manual multi-table delete queries."),

            ("Q11: How do you prevent SQL Injection in your backend?",
             "<b>Answer:</b> We use parameterized prepared statements in mysql2/promise: 'pool.query(\"SELECT * FROM users WHERE email = ?\", [email])'. The database driver treats the array arguments strictly as data literals, rendering SQL injection payloads like ' OR 1=1 -- harmless."),

            ("Q12: Why did you use TINYINT instead of regular INT for bedrooms and cleanliness?",
             "<b>Answer:</b> A standard INT occupies 4 bytes (up to 2 billion), which is wasteful for bedroom counts (1 to 5) or cleanliness ratings (1 to 5). TINYINT UNSIGNED occupies only 1 byte (0 to 255), saving disk storage, conserving RAM in the InnoDB buffer pool, and improving query cache efficiency.")
        ]),

        ("Category 3: Backend Architecture, Node.js & Security", [
            ("Q13: Walk me through your JWT authentication and route protection pipeline.",
             "<b>Answer:</b> On login, authController.js verifies passwords with bcrypt.compare() and signs a JWT (7-day validity) containing user id, email, and role. On protected routes, we chain two middlewares: 'verifyToken' (extracts Bearer token, verifies HMAC signature, checks active user) and 'requireRole' (e.g. requireRole('owner') blocks tenants with HTTP 403 Forbidden)."),

            ("Q14: Why do you use bcrypt with 10 salt rounds instead of MD5 or SHA256?",
             "<b>Answer:</b> MD5 and SHA256 are fast general-purpose hashing algorithms susceptible to GPU-accelerated rainbow table attacks. bcrypt is an adaptive cryptographic key-derivation function that computes 2^10 = 1,024 key expansion cycles with a unique random salt, making brute-force dictionary attacks computationally infeasible."),

            ("Q15: How do you handle file uploads securely with Multer?",
             "<b>Answer:</b> In uploadMiddleware.js, we configure diskStorage to strip user filenames and generate unique sanitized names: 'listing-<timestamp>-<rand>.<ext>'. We enforce a fileFilter validating MIME types (JPEG, PNG, WebP only) and enforce limits of 5MB per file and max 5 photos per listing."),

            ("Q16: What is CORS and why did you configure it in server.js?",
             "<b>Answer:</b> Cross-Origin Resource Sharing is a browser security mechanism blocking scripts on http://localhost:3000 from accessing an API on http://localhost:5000. In server.js, we configured cors() to explicitly whitelist frontend origins and permit credentials and HTTP methods (GET, POST, PUT, PATCH, DELETE)."),

            ("Q17: What happens if an unhandled runtime error occurs in an Express route?",
             "<b>Answer:</b> In errorHandler.js, we implemented a 4-argument global error middleware '(err, req, res, next)'. When any controller invokes next(error), Express routes directly to this handler, logs the stack trace to the terminal, and returns a clean HTTP 500 JSON payload, preventing the server from crashing or leaking internal paths to clients."),

            ("Q18: How is server-side pagination implemented in GET /api/listings?",
             "<b>Answer:</b> In listingModel.js, we calculate 'offset = (page - 1) * limit' and append 'LIMIT ? OFFSET ?' to the SQL query. We use 'COUNT(*) OVER() AS total_count' to get total matching rows in the same query, then calculate totalPages. This prevents high memory consumption on large tables.")
        ]),

        ("Category 4: Frontend State, React Patterns & Performance", [
            ("Q19: What is the difference between useState and useEffect?",
             "<b>Answer:</b> useState declares reactive local state variables inside a component that re-render the DOM when mutated. useEffect manages component side-effects—such as querying REST endpoints, syncing to localStorage, or attaching event listeners after the DOM renders."),

            ("Q20: Why did you use React Context API instead of Redux?",
             "<b>Answer:</b> Redux introduces substantial boilerplate (actions, reducers, dispatchers) suited for massive apps. React Context API (AuthContext, FavoritesContext, ToastContext) paired with useState cleanly solves prop-drilling for global state like the logged-in user and saved properties without bloating the bundle size."),

            ("Q21: What is the purpose of useCallback and useMemo in your project?",
             "<b>Answer:</b> useCallback (used in OwnerDashboard.jsx) memoizes the data-fetching function to prevent recreation on every render and avoid infinite useEffect loops. useMemo (used in Listings.jsx) memoizes filtered arrays so complex multi-criteria filtering only recalculates when filter parameters actually change."),

            ("Q22: Why did you use Vite instead of Create React App (CRA)?",
             "<b>Answer:</b> CRA is officially deprecated and relies on Webpack, which bundles the entire project before launching the dev server. Vite uses native ES Modules (ESM) and pre-bundles dependencies with Go-based esbuild, providing instant server start (< 1 second) and lightning-fast Hot Module Replacement (HMR)."),

            ("Q23: What is your frontend defensive fallback architecture?",
             "<b>Answer:</b> In listingService.js, tenantService.js, and requestService.js, every Axios call is wrapped in a try/catch block. If the local backend or MySQL is unreachable during a viva demo, the service catches the error, logs a warning, and falls back to mockData.js and localStorage so the UI never crashes."),

            ("Q24: How does the Dual-Purpose VisitModal.jsx work?",
             "<b>Answer:</b> VisitModal.jsx is a polymorphic component with an internal state ('visit' vs 'rent'). In visit mode, it shows time slots adapted to Dhaka traffic and prayers; in rent mode, it provides an offered monthly rent input. Both submit cleanly to POST /api/requests.")
        ]),

        ("Category 5: Dhaka Urban Realities & Proposal Alignment", [
            ("Q25: Where does your secondary rental dataset come from as required by your proposal?",
             "<b>Answer:</b> To satisfy the proposal requirement of using real-life data from 2–3 active property websites, we modeled data from Bikroy.com (bachelor sublets in Mirpur/Bashundhara), bdHousing.com (family flats in Dhanmondi), and Rents.com.bd (furnished apartments in Banani/Uttara). Stored in the market_listings table, it powers the /market Chart.js analytics dashboard."),

            ("Q26: Why does Dhaka need a dedicated housing platform instead of Facebook groups?",
             "<b>Answer:</b> Facebook housing groups are unstructured, unsearchable, and filled with informal brokers charging 30-50% commission. Posts get buried, pricing is hidden behind 'inbox for rent', and there is zero verification. HomeMatch provides verified Student ID and NID badges, zero-broker direct connections, and quantitative habit matching."),

            ("Q27: How are the 5 lifestyle factors weighted for roommate matching?",
             "<b>Answer:</b> Based on urban living research in Dhaka, roommate friction is weighted quantitatively: Smoking Habit holds 30% (highest conflict factor); Cleanliness holds 25%; Sleep/Quiet Hours hold 20%; Budget/Area holds 15%; and Cooking/Guests hold 10%. Stored in tenant_profiles, these drive Cosine Similarity and KNN vector matching."),

            ("Q28: Why do you track Gas Line vs LP Cylinder in amenities?",
             "<b>Answer:</b> In Dhaka, pipeline gas connection (Titas Gas) is one of the highest decision factors for renters. Newer buildings lacking pipeline permissions rely on LP gas cylinders, costing an extra ৳1,500–৳3,000 per month. Listing this explicitly protects tenants from hidden monthly costs."),

            ("Q29: Why is Generator Backup an important amenity in Dhaka?",
             "<b>Answer:</b> Intermittent load-shedding during peak summer months makes elevator, water pump, and light backup essential for high-rise buildings. HomeMatch tracks generator availability so bachelors and families can filter accordingly."),

            ("Q30: How does your Rent Split Calculator work?",
             "<b>Answer:</b> In shared Dhaka bachelor flats, roommates frequently dispute rent due to unequal room sizes or attached bathrooms. Our Rent Split Calculator (RentSplitCalculator.jsx) takes total flat rent and applies weights: proportional bedroom square footage, plus configurable premiums for attached baths and private balconies.")
        ])
    ]

    for cat_title, q_list in categories:
        story.append(Paragraph(cat_title, cat_style))
        story.append(HRFlowable(width="100%", thickness=0.75, color=colors.HexColor('#0d9488'), spaceBefore=2, spaceAfter=6))
        for q_text, a_text in q_list:
            story.append(Paragraph(q_text, q_style))
            story.append(Paragraph(a_text, a_style))
        story.append(Spacer(1, 4))

    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Master Questions PDF successfully built: {filename}")

if __name__ == "__main__":
    build_questions_pdf(r"d:\final projecty\HomeMatch_Viva_Master_Questions_Bank.pdf")
