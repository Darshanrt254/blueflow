import createError from 'http-errors';

/**
 * Global error handler middleware
 */
export const errorHandler = (err, req, res, next) => {
    // Set status code
    const statusCode = err.statusCode || err.status || 500;

    // Log error for debugging
    if (statusCode === 500) {
        console.error('Server Error:', err);
    }

    // Prepare error response
    const errorResponse = {
        success: false,
        message: err.message || 'Internal Server Error',
        ...(process.env.NODE_ENV === 'development' && {
            stack: err.stack,
            error: err,
        }),
    };

    // Send error response
    res.status(statusCode).json(errorResponse);
};

/**
 * Handle 404 - Not Found
 */
export const notFoundHandler = (req, res, next) => {
    next(createError(404, `Route ${req.originalUrl} not found`));
};

/**
 * Async handler wrapper to catch errors in async route handlers
 */
export const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

export default {
    errorHandler,
    notFoundHandler,
    asyncHandler,
};
