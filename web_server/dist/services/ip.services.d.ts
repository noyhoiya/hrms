import { Request, Response, NextFunction } from 'express';
import { IncomingMessage } from 'http';
interface ClientIPInfo {
    ip: string | null;
    isPublic: boolean;
    source: string;
    allIPs: string[];
    isIPv6: boolean;
}
/**
 * Extract client's public IP from request headers and connection info
 */
export declare function getClientPublicIP(req: Request | IncomingMessage): ClientIPInfo;
/**
 * Express middleware to attach client IP info to request
 */
export declare function clientIPMiddleware(req: Request, res: Response, next: NextFunction): void;
/**
 * Get only the public IP (simple version)
 */
export declare function getPublicIPOnly(req: Request | IncomingMessage): string | null;
export {};
//# sourceMappingURL=ip.services.d.ts.map