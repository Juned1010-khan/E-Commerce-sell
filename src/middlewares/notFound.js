import { apiError } from '../utils/apiError.js';

export const notFound = (req, res, next) => {
  next(apiError(404, `Route ${req.method} ${req.originalUrl} not found`));
};