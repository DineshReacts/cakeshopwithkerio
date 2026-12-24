import express from 'express';
import helmet from 'helmet';
import { corsMiddleware } from './middleware/corsConfig.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import sampleRoutes from './routes/sampleRoutes.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { getDBStatus } from './config/db.js';
import { requireDB } from './middleware/dbGuard.js';

const app = express();

// Trust first proxy hop (required on Render for accurate IP-based rate limiting)
app.set('trust proxy', 1);

// Security headers (allow cross-origin API consumption by the Vercel frontend)
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// CORS configuration & explicit preflight handling
app.use(corsMiddleware);
app.options('*', corsMiddleware);

// Body parsing with size limit
app.use(express.json({ limit: '100kb' }));

// Global API rate limiting
app.use('/api', apiLimiter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    service: 'GS CAKES & SWEETS API',
    database: getDBStatus(),
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// API routes (require live MongoDB connection)
app.use('/api', requireDB, productRoutes);
app.use('/api', requireDB, orderRoutes);
app.use('/api', requireDB, contactRoutes);

// Demo in-memory CRUD routes are disabled in production
if (process.env.NODE_ENV !== 'production') {
  app.use('/api', sampleRoutes);
}

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
