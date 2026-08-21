import { apiError } from '../utils/apiError.js';

const translators = [
  { 
    match: (e) => e.name === 'ValidationError' && e.errors,
    make: (e) => apiError(400, 'Validation failed', Object.values(e.errors).map((x) => x.message)) 
  },
  { 
    match: (e) => e.code === 11000,
    make: (e) => apiError(409, `${Object.keys(e.keyValue ?? {})[0]} already exists`) 
  },
  { 
    match: (e) => e.name === 'CastError', 
    make: (e) => apiError(400, `Invalid ${e.path}`) 
  },
  { 
    match: (e) => e.name === 'JsonWebTokenError', 
    make: () => apiError(401, 'Invalid token') 
  },
  { 
    match: (e) => e.name === 'TokenExpiredError', 
    make: () => apiError(401, 'Token expired') 
  },
  { 
    match: (e) => e.code === 'LIMIT_FILE_SIZE', 
    make: () => apiError(400, 'File must be 2 MB or smaller') 
  }
];

const normalise = (err) => {
  if (err?.isApiError) return err;
  const t = translators.find((x) => x.match(err));
  return t ? t.make(err) : apiError(err?.statusCode || 500, err?.message || 'Internal server error');
};

export const errorHandler = (err, req, res, next) => {
  const e = normalise(err);
  res.status(e.statusCode).json({
    success: false, 
    statusCode: e.statusCode, 
    message: e.message, 
    errors: e.errors ?? [],
    ...(process.env.NODE_ENV === 'development' && { stack: err?.stack }),
  });
};