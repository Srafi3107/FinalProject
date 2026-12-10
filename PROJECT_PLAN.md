# HomeMatch — Project Plan

AI-powered housing and roommate matching platform for urban Bangladesh (mainly Dhaka).

## Overview & Guidelines
- Timeline: October 4 to October 31 (28 days).
- One git commit per task, in order, using clear conventional commit messages (`feat:`, `fix:`, `style:`, `chore:`, `docs:`, `refactor:`, `test:`).
- Each commit must leave the project in a working state.
- Until backend is ready, frontend uses mock data from `src/data/mockData.js`.

## Tech Stack
- **Frontend**: React (Vite), React Router, Axios, Chart.js (react-chartjs-2), Plain CSS / CSS variables.
- **Backend**: Node.js + Express, JWT auth, bcrypt, Multer for image uploads.
- **Database**: MySQL (mysql2), `database/schema.sql`, `database/seed.sql` with Dhaka sample data.
- **AI Service**: Python + FastAPI, scikit-learn, pandas, NumPy, joblib.
- **Scraper**: Python (requests + BeautifulSoup).
- **Locations**: Area names only (Mirpur, Dhanmondi, Uttara, Mohammadpur, Banani, Gulshan, Bashundhara, Badda, Rampura, Motijheel, etc.).

## Folder Structure
```
homematch/
  frontend/
  backend/
  ai-service/
  scraper/
  database/
  README.md
  PROJECT_PLAN.md
  PROGRESS.md
```

## 28-Day Schedule

### Week 1 — Frontend with mock data
- **Day 1 (Oct 4)**:
  1) Init React app with Vite in frontend/ + .gitignore
  2) Folder structure (components, pages, services, context, data, styles)
  3) Color theme + global CSS variables
  4) React Router with placeholder pages
  5) Responsive Navbar
  6) Footer
  7) Home page hero section
- **Day 2 (Oct 5)**: 1) Home "How it works" + features sections  2) Login page UI  3) Register page UI with role selection  4) Form validation for login/register  5) 404 page  6) Reusable Button and Input components  7) Mobile polish for home and auth pages
- **Day 3 (Oct 6)**: 1) mockData.js with sample listings  2) ListingCard component  3) Listings page grid  4) Filter sidebar UI  5) Search bar  6) Filtering logic on mock data  7) Listing details page
- **Day 4 (Oct 7)**: 1) Tenant dashboard layout with sidebar  2) Housing preferences form  3) Lifestyle habits form  4) Profile page view  5) Recommended houses section with match % and reasons (mock)  6) RoommateCard component  7) Find a roommate page (mock)
- **Day 5 (Oct 8)**: 1) Owner dashboard layout  2) My listings table  3) Add listing form  4) Image upload with preview  5) Edit listing page  6) Visit/rent requests list UI  7) Mark as rented toggle (UI)
- **Day 6 (Oct 9)**: 1) Admin dashboard layout  2) Stats cards  3) Users table with verify button  4) Listing approval table  5) Reports page  6) Rent Market Dashboard page layout with summary cards  7) Chart.js charts with mock market data
- **Day 7 (Oct 10)**: 1) Rent split calculator  2) Visit scheduling modal  3) Star rating component + reviews list  4) Favorites page  5) Toast notifications  6) Loading and empty states  7) Responsive check across all pages

### Week 2 — Backend + database + connect frontend
- **Day 8 (Oct 11)**: 1) Express setup in backend/  2) Folder structure (routes, controllers, middleware, config)  3) .env + .env.example  4) MySQL connection  5) Health route  6) Global error handler  7) Users table in schema.sql
- **Day 9 (Oct 12)**: 1) Full schema.sql (all tables)  2) seed.sql with Dhaka data  3) Register API with bcrypt  4) Login API with JWT  5) Auth middleware  6) Role middleware  7) Input validation for auth
- **Day 10 (Oct 13)**: 1) Axios instance in frontend  2) AuthContext  3) Connect register  4) Connect login  5) Protected routes by role  6) Logout  7) Show user name and role in Navbar
- **Day 11 (Oct 14)**: 1) Listings model/queries  2) Create listing API  3) Multer photo upload  4) Update and delete listing APIs  5) Get my listings API  6) Get single listing API  7) Listing validation
- **Day 12 (Oct 15)**: 1) Search API with filters  2) Pagination  3) Connect listings page  4) Connect listing details  5) Connect owner add/edit form  6) Connect owner listings table  7) Replace listing mock data
- **Day 13 (Oct 16)**: 1) Tenant profile table queries  2) Save/update preferences API  3) Connect preferences form  4) Connect lifestyle form  5) Favorites API  6) Connect favorites  7) Profile completeness indicator
- **Day 14 (Oct 17)**: 1) Visit request API  2) Owner accept/reject visit API  3) Rent request API  4) Mark listing as rented API  5) Connect visit modal  6) Connect owner requests list  7) Tenant "my requests" page

### Week 3 — Scraper, dashboard, AI
- **Day 15 (Oct 18)**: 1) scraper/ setup + requirements.txt  2) robots.txt checker  3) Base scraper with delay and User-Agent  4) Bikroy scraper  5) Save raw data to CSV  6) Logging  7) Scraper README section
- **Day 16 (Oct 19)**: 1) bdHousing scraper  2) Rents.com.bd scraper (or bdto-let backup)  3) Manual CSV import  4) Combine sources  5) Page limits and error handling  6) Run-all script  7) Test run notes
- **Day 17 (Oct 20)**: 1) market_listings table  2) Area name standardization  3) Rent text to integer  4) Remove duplicates and outliers  5) Load cleaned data into MySQL  6) Weekly re-run script  7) Data summary printout
- **Day 18 (Oct 21)**: 1) Dashboard API: avg rent by area  2) By bedrooms  3) By website comparison  4) Listings per website + furnished vs unfurnished  5) Rent trend over time  6) Summary cards API  7) Connect dashboard charts and filters to real data
- **Day 19 (Oct 22)**: 1) ai-service/ FastAPI setup  2) Health endpoint  3) Config file with weights  4) Preprocessing module (Min-Max, One-Hot)  5) Hard filter module  6) House recommender (content-based)  7) /recommend/houses endpoint
- **Day 20 (Oct 23)**: 1) Reasons generator for houses  2) Express route calling FastAPI  3) Error handling if AI is down  4) Connect recommended houses section  5) Show match % and reasons  6) Simple tests for recommender  7) AI section in README
- **Day 21 (Oct 24)**: 1) Roommate feature vectors  2) Weighted cosine similarity  3) KNN top-K  4) Roommate reasons generator  5) /recommend/roommates endpoint  6) Express route  7) Connect Find a roommate page

### Week 4 — Matching, rent prediction, admin, finish
- **Day 22 (Oct 25)**: 1) Roommate requests table queries  2) Send request API  3) Accept/reject API  4) Matched pairs API  5) Connect request buttons  6) My roommate requests page  7) Matched roommate view
- **Day 23 (Oct 26)**: 1) Combined profile builder  2) /recommend/shared-houses endpoint  3) Express route  4) Shared houses page  5) Connect rent split calculator to real listing  6) Edge cases (no common area)  7) Tests
- **Day 24 (Oct 27)**: 1) Training data prep from market_listings  2) Linear Regression baseline  3) Random Forest model + MAE/R² log  4) Save model with joblib  5) /predict/rent endpoint  6) Express route  7) "May be overpriced" badge on listings
- **Day 25 (Oct 28)**: 1) Admin stats API  2) Verify user API + ID upload  3) Approve/remove listing API  4) Reports API  5) Connect admin dashboard  6) Verified badge on profiles  7) Only approved listings shown publicly
- **Day 26 (Oct 29)**: 1) Ratings and reviews API  2) Connect ratings  3) Report user/listing API  4) Block user API  5) Connect report and block  6) Average rating on listings  7) Notification badges for new requests
- **Day 27 (Oct 30)**: 1) Test full tenant flow  2) Test owner flow  3) Test admin flow  4) Fix bugs  5) Improve validation messages  6) Mobile responsive fixes  7) Code cleanup and comments
- **Day 28 (Oct 31)**: 1) Root README with setup for all parts  2) ai-service/MODELS.md explaining each model simply  3) Check all .env.example files  4) Update seed data  5) Final UI polish  6) Final PROGRESS.md  7) Tag version v1.0
