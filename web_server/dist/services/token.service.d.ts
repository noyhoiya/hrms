import { TokenPayload, Tokens } from '../interfaces/token.interface';
declare class TokenService {
    generateToken(userId: number, roleId: number, secret: string, expiresIn: number): string;
    generateAuthTokens(user: {
        user_id: number;
        role_id: number;
    }): Promise<Tokens>;
    verifyToken(token: string, secret: string): TokenPayload;
    revokeRefreshToken(token: string): Promise<void>;
    isRefreshTokenValid(token: string): Promise<boolean>;
}
declare const _default: TokenService;
export default _default;
//# sourceMappingURL=token.service.d.ts.map