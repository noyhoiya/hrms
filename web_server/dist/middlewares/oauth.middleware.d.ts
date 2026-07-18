import { NextFunction, Request, Response } from "express";
import { JwtPayload } from "jsonwebtoken";
declare global {
    namespace Express {
        interface Request {
            user?: JwtPayload & {
                id: number;
                email: string;
                role: number;
            };
        }
    }
}
declare class AuthMiddleware {
    static protect: (req: Request, res: Response, next: NextFunction) => void;
}
export default AuthMiddleware;
//# sourceMappingURL=oauth.middleware.d.ts.map