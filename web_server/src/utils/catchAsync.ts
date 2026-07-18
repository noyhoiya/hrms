// src/utils/catchAsync.ts (Create this file if it doesn't exist)

import { Request, Response, NextFunction } from 'express';

// Define a type for an async Express middleware/route handler
type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<any>;

/**
 * Wraps an asynchronous Express route handler or middleware.
 * Catches any errors (including rejected promises) and passes them to the next middleware
 * (typically your global error handler).
 *
 * @param fn The asynchronous function to wrap (e.g., a controller method or middleware).
 * @returns An Express middleware function that handles errors.
 */
const catchAsync = (fn: AsyncHandler) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // Call the asynchronous function 'fn'.
    // If it returns a Promise, attach a .catch() handler to it.
    // Any error (rejection) from the Promise will be passed to 'next()',
    // which then forwards it to your global error handling middleware.
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export default catchAsync;