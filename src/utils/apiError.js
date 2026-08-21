export const apiError = (statusCode, message = 'Something went wrong', errors = []) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  err.errors = errors;
  err.success = false;
  err.isApiError = true;
  Error.captureStackTrace(err, apiError);
  return err;
};