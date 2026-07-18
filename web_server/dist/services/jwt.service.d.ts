import { JwtPayload } from 'jsonwebtoken';
import { user } from '../models/user';
declare class JwtService {
    static generateToken(user: user): string;
    static verifyToken(token: string): JwtPayload | null;
}
export default JwtService;
//# sourceMappingURL=jwt.service.d.ts.map