import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import compression from 'compression';
import mongoSanitize from 'express-mongo-sanitize';
import rateLimit from 'express-rate-limit';

import { apiResponse } from './utils/apiResponse.js';
import { apiError } from './utils/apiError.js';
import { asyncHandler } from './utils/asyncHandler.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

// Middleware Chain
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(mongoSanitize());
app.use(compression());
app.use(morgan('dev'));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 })); // Basic global rate limit

// Routes
app.get('/api/v1/health', (req, res) => {
  res.status(200).json(apiResponse(200, {
    service: 'ecom-backend',
    env: process.env.NODE_ENV,
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  }, 'API is running'));
});

app.get('/api/v1/boom', asyncHandler(async () => {
  throw apiError(418, 'This error was thrown on purpose to test errorHandler');
}));

// Error Handling (Must be last)
app.use(notFound);
app.use(errorHandler);

export { app };