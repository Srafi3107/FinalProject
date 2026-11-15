const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const { testConnection } = require('./config/db');
const healthRoutes = require('./routes/healthRoutes');
const authRoutes = require('./routes/authRoutes');
const listingRoutes = require('./routes/listingRoutes');
const tenantRoutes = require('./routes/tenantRoutes');
const favoriteRoutes = require('./routes/favoriteRoutes');
const requestRoutes = require('./routes/requestRoutes');
const roommateRoutes = require('./routes/roommateRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const marketRoutes = require('./routes/marketRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

// Load environment variables from .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Parsing Middlewares
const allowedOrigins = [
  process.env.CLIENT_URL,
  'http://localhost:3000',
  'http://localhost:5173',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:5173'
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1 || allowedOrigins.includes('*')) {
      return callback(null, true);
    }
    return callback(null, true);
  },
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded listing photos statically
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Root welcome endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to HomeMatch API — Housing & Roommate Matching for Dhaka',
    docs: '/api/health',
    version: '1.0.0'
  });
});

// Direct and API-prefixed health check routes
app.use('/', healthRoutes); // Provides GET /health
app.use('/api', healthRoutes); // Provides GET /api/health

// API Routes
app.use('/api/auth', authRoutes); // Auth & Session endpoints
app.use('/api/listings', listingRoutes); // Property Listings & Photo Upload endpoints
app.use('/api/tenant', tenantRoutes); // Tenant profile, housing preferences, lifestyle habits
app.use('/api/favorites', favoriteRoutes); // Bookmarked properties
app.use('/api/requests', requestRoutes); // Visit & rent inquiries and status management
app.use('/api/roommates', roommateRoutes); // AI roommate matching, compatibility matrix, connect invitations
app.use('/api/reviews', reviewRoutes); // Property & owner reviews and ratings
app.use('/api/market', marketRoutes); // Scraped rental trends & ML rent prediction
app.use('/api/admin', adminRoutes); // Admin moderation, user blocking, listing approval

// 404 handler for undefined routes
app.use(notFoundHandler);

// Global Error Handler
app.use(errorHandler);

// Start Server & Test Database Connection
app.listen(PORT, async () => {
  console.log(`=========================================`);
  console.log(`🚀 HomeMatch Backend running on port ${PORT}`);
  console.log(`📡 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`=========================================`);
  await testConnection();
});

module.exports = app;
