import { Request, Response, NextFunction } from 'express';
type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<any>;
/**
 * Wraps an asynchronous Express route handler or middleware.
 * Catches any errors (including rejected promises) and passes them to the next middleware
 * (typically your global error handler).
 *
 * @param fn The asynchronous function to wrap (e.g., a controller method or middleware).
 * @returns An Express middleware function that handles errors.
 */
declare const catchAsync: (fn: AsyncHandler) => (req: Request, res: Response, next: NextFunction) => void;
export default catchAsync;
//# sourceMappingURL=catchAsync.d.ts.map