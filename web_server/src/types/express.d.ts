// Create a file: src/types/express.d.ts
import { Request } from 'express';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        email: string;
        username: string;
        role_id: number;
        employee_id: number;
        // Add other user properties as needed
      };
    }
  }
}

// Alternative approach - create a custom interface
export interface AuthenticatedRequest extends Request {
  user: {
    id: number;
    email: string;
    username: string;
    role_id: number;
    employee_id: number;
    // Add other user properties as needed
  };
}