const getValidationDetails = (error) => {
  if (!error.errors) {
    return null;
  }

  return Object.values(error.errors).map((fieldError) => ({
    field: fieldError.path,
    message: fieldError.message
  }));
};

const errorHandler = (error, req, res, next) => {
  let statusCode = error.statusCode || 500;
  let message = error.message || 'Internal server error';
  let details = error.details || null;

  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
    details = getValidationDetails(error);
  }

  if (error.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${error.path}: ${error.value}`;
  }

  if (error.code === 11000) {
    statusCode = 400;
    message = 'Duplicate field value';
    details = error.keyValue;
  }

  if (statusCode === 500) {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(details ? { details } : {})
  });
};

export default errorHandler;
