import os
import sys
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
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
        self.setFont("Helvetica", 9)
        self.setFillColor(colors.HexColor("#64748b"))
        
        # Header (Pages > 1)
        if self._pageNumber > 1:
            self.drawString(54, 11 * inch - 36, "HomeMatch — Mid-Project Viva Cheat Sheet & Code Reference")
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.5)
            self.line(54, 11 * inch - 42, 8.5 * inch - 54, 11 * inch - 42)

        # Footer
        page_str = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(8.5 * inch - 54, 30, page_str)
        self.drawString(54, 30, "Confidential • Final Year University Viva Defense")
        self.setStrokeColor(colors.HexColor("#cbd5e1"))
        self.setLineWidth(0.5)
        self.line(54, 42, 8.5 * inch - 54, 42)
        
        self.restoreState()

def build_pdf(filename="HomeMatch_Viva_CheatSheet.pdf"):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=54,
        bottomMargin=54
    )

    styles = getSampleStyleSheet()

    # Custom styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=22,
        leading=26,
        textColor=colors.HexColor('#0f172a'),
        spaceAfter=4
    )

    subtitle_style = ParagraphStyle(
        'DocSub',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=11,
        leading=15,
        textColor=colors.HexColor('#0d9488'),
        spaceAfter=15
    )

    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=14,
        leading=18,
        textColor=colors.HexColor('#0f172a'),
        spaceBefore=12,
        spaceAfter=8,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'Heading2_Custom',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=15,
        textColor=colors.HexColor('#0d9488'),
        spaceBefore=8,
        spaceAfter=4,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13.5,
        textColor=colors.HexColor('#334155'),
        spaceAfter=6
    )

    bullet_style = ParagraphStyle(
        'Bullet_Custom',
        parent=body_style,
        leftIndent=12,
        firstLineIndent=-8,
        spaceAfter=4
    )

    qa_q_style = ParagraphStyle(
        'QA_Q',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#0f766e'),
        spaceBefore=6,
        spaceAfter=2,
        keepWithNext=True
    )

    qa_a_style = ParagraphStyle(
        'QA_A',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13.5,
        textColor=colors.HexColor('#1e293b'),
        spaceAfter=8
    )

    table_header_style = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=11,
        textColor=colors.white
    )

    table_cell_style = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor('#1e293b')
    )

    story = []

    # Title Banner
    story.append(Paragraph("HomeMatch — Mid-Project Viva Cheat Sheet", title_style))
    story.append(Paragraph("Brief Code Architecture, Module Locations & 10 Essential Viva Q&A", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#0d9488'), spaceBefore=0, spaceAfter=12))

    # SECTION 1: Architecture Summary
    story.append(Paragraph("1. System Architecture at a Glance", h1_style))
    arch_summary = (
        "<b>HomeMatch</b> is a 3-tier decoupled web platform designed specifically for Dhaka's housing crisis. "
        "<b>Frontend:</b> React 18 + Vite (Port 3000) • <b>Backend:</b> Node.js + Express.js REST API (Port 5000) • "
        "<b>Database:</b> MySQL 8.0 relational database (10 normalized tables). "
        "Days 1 to 14 (Weeks 1 & 2) are 100% complete with full CRUD, JWT authentication, and visit/rent applications."
    )
    story.append(Paragraph(arch_summary, body_style))
    story.append(Spacer(1, 6))

    # SECTION 2: 10-Second Module Cheat Sheet Table
    story.append(Paragraph("2. Quick File & Module Reference Table", h1_style))
    
    table_data = [
        [Paragraph("Feature / Module", table_header_style), Paragraph("Exact File Location", table_header_style), Paragraph("Key Logic / Function in Code", table_header_style)],
        [
            Paragraph("<b>Database Schema</b>", table_cell_style),
            Paragraph("database/schema.sql", table_cell_style),
            Paragraph("10 normalized tables with foreign keys and ACID constraints.", table_cell_style)
        ],
        [
            Paragraph("<b>3-Portal Scraped Data</b>", table_cell_style),
            Paragraph("database/seed.sql<br/>frontend/.../MarketDashboard.jsx", table_cell_style),
            Paragraph("Real-life rental datasets from <b>Bikroy, bdHousing & Rents.com.bd</b>.", table_cell_style)
        ],
        [
            Paragraph("<b>JWT Auth & Protection</b>", table_cell_style),
            Paragraph("backend/src/middleware/<br/>authMiddleware.js", table_cell_style),
            Paragraph("Extracts Bearer token, verifies signature, blocks suspended users.", table_cell_style)
        ],
        [
            Paragraph("<b>Photo Uploads</b>", table_cell_style),
            Paragraph("backend/src/middleware/<br/>uploadMiddleware.js", table_cell_style),
            Paragraph("Multer diskStorage with unique timestamp filenames; max 5 files / 5MB.", table_cell_style)
        ],
        [
            Paragraph("<b>Listings & Transactions</b>", table_cell_style),
            Paragraph("backend/src/models/<br/>listingModel.js", table_cell_style),
            Paragraph("SQL transactions (commit/rollback) for listings + photos; pagination.", table_cell_style)
        ],
        [
            Paragraph("<b>Tenant Lifestyle Profile</b>", table_cell_style),
            Paragraph("backend/src/models/<br/>tenantProfileModel.js", table_cell_style),
            Paragraph("Computes 0-100% completeness; saves 5 weighted lifestyle habits.", table_cell_style)
        ],
        [
            Paragraph("<b>Visit & Rent Requests</b>", table_cell_style),
            Paragraph("backend/src/models/<br/>requestModel.js", table_cell_style),
            Paragraph("Visit schedules and rent proposals; prevents owner self-booking.", table_cell_style)
        ],
        [
            Paragraph("<b>Frontend API Client</b>", table_cell_style),
            Paragraph("frontend/src/services/api.js", table_cell_style),
            Paragraph("Axios instance injecting Bearer tokens and catching 401 expiries.", table_cell_style)
        ],
        [
            Paragraph("<b>Defensive Fallback</b>", table_cell_style),
            Paragraph("frontend/src/services/<br/>*Service.js", table_cell_style),
            Paragraph("Transparent try/catch fallback to mockData if server is offline.", table_cell_style)
        ],
        [
            Paragraph("<b>Dual-Purpose Modal</b>", table_cell_style),
            Paragraph("frontend/src/components/<br/>VisitModal.jsx", table_cell_style),
            Paragraph("Polymorphic modal for both physical visits and rent applications.", table_cell_style)
        ]
    ]

    t = Table(table_data, colWidths=[1.5 * inch, 2.2 * inch, 3.3 * inch])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#0d9488')),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#cbd5e1')),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#f8fafc')])
    ]))
    story.append(t)
    story.append(Spacer(1, 14))

    # SECTION 3: Top 10 Viva Coding Questions & Direct Model Answers
    story.append(Paragraph("3. Top 10 Viva Coding Questions & Answers", h1_style))
    story.append(Paragraph("Memorize these crisp technical explanations to impress examiners:", body_style))
    story.append(Spacer(1, 4))

    qas = [
        ("Q1: Why did you choose MySQL instead of MongoDB (MERN Stack)?",
         "Real estate data is strictly relational: a Listing belongs to an Owner; child Photos belong to a Listing; and Requests/Favorites link Tenants with Properties. MySQL guarantees ACID transactions—when inserting a listing and multiple photos, we use 'beginTransaction()' and 'commit()'. If an image insert fails, everything rolls back, preventing orphaned data. MySQL also provides foreign key cascades and indexing on numeric ranges like rent and size."),

        ("Q2: Where did you get real-life data from 2–3 websites as per your proposal?",
         "We targeted Bikroy.com (for bachelor sublets in Mirpur/Bashundhara), bdHousing.com (for standard family apartments in Dhanmondi), and Rents.com.bd (for furnished flats in Banani/Uttara). In database/schema.sql, we created a dedicated 'market_listings' table to store cleaned data, which powers the Dhaka Rental Market Analytics Dashboard (/market) using Chart.js."),

        ("Q3: How do you handle file uploads securely with Multer?",
         "In backend/src/middleware/uploadMiddleware.js, we configure multer.diskStorage. We strip user filenames to prevent collision and script execution, generating unique names: 'listing-<timestamp>-<rand>.<ext>'. We use a fileFilter validating MIME types (JPEG, PNG, WebP only) and limit uploads to 5 images per listing and 5MB per file."),

        ("Q4: How do you search array fields like 'bachelor' or 'student' in MySQL?",
         "We store allowed tenant types as JSON columns in MySQL. Instead of slow and error-prone SQL LIKE wildcards, we use MySQL's native JSON function: 'WHERE JSON_CONTAINS(tenant_type, JSON_QUOTE(?))'. This executes directly on structured JSON arrays with high speed and zero substring mismatch."),

        ("Q5: What happens if your backend server is offline during viva demonstration?",
         "We engineered a defensive Service Layer pattern. Every frontend service (listingService, tenantService, requestService) wraps API calls in a try/catch block. If Express or MySQL drops, the client catches the error, logs a warning, and seamlessly falls back to pre-seeded mockData and localStorage. The UI continues operating without crashing."),

        ("Q6: How does JWT authentication and route protection work in code?",
         "On login, authController.js verifies bcrypt hashes and signs a JWT (7-day expiry) containing id, email, and role. We protect routes via two chained middlewares: 'verifyToken' (parses Authorization Bearer header and attaches req.user) and 'requireRole' (e.g. requireRole('owner') blocks tenants from posting listings with HTTP 403 Forbidden)."),

        ("Q7: How is server-side pagination implemented in GET /api/listings?",
         "In listingModel.js, we take page and limit query params, calculate 'offset = (page - 1) * limit', and append 'LIMIT ? OFFSET ?' to the SQL query. We use 'COUNT(*) OVER() AS total_count' to retrieve the total matching rows in the same query, then calculate totalPages. This prevents high memory usage on large databases."),

        ("Q8: How are the 5 lifestyle factors weighted for roommate matching?",
         "Based on Dhaka urban living research, roommate conflict is weighted quantitatively: Smoking Habit holds 30% (highest conflict factor); Cleanliness holds 25%; Sleep/Quiet Hours hold 20%; Budget/Area holds 15%; and Cooking/Guests hold 10%. These values are stored in tenant_profiles and will be normalized for Cosine Similarity and KNN in Day 15."),

        ("Q9: How did you implement both physical visits and rent proposals in one modal?",
         "VisitModal.jsx is a polymorphic component with an internal state ('visit' vs 'rent'). In visit mode, it shows time slots adapted to Dhaka traffic and prayers (Morning, Afternoon, Evening, After Maghrib). In rent mode, it provides an offered monthly rent input. Both submit cleanly to POST /api/requests with type='visit' or type='rent'."),

        ("Q10: What is the composite unique key in the favorites table for?",
         "In schema.sql, we defined 'UNIQUE KEY uq_user_favorite (user_id, listing_id)'. This database-level constraint physically prevents a user from bookmarking the same property twice, guaranteeing idempotency even under rapid double-clicking.")
    ]

    for q, a in qas:
        story.append(Paragraph(q, qa_q_style))
        story.append(Paragraph(a, qa_a_style))

    # Build the document
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"PDF successfully built: {filename}")

if __name__ == "__main__":
    build_pdf(r"d:\final projecty\HomeMatch_Viva_CheatSheet.pdf")
