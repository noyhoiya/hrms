export declare class RefreshTokenRepository {
    createToken(userId: number, expiresAt: Date): Promise<{
        token: string;
        expires_at: Date;
    }>;
    findToken(token: string): Promise<import("../models/refresh_token").refresh_token | null>;
    deleteToken(token: string): Promise<number>;
}
export declare const refresh_token_repo: RefreshTokenRepository;
//# sourceMappingURL=refresh_token.repo.d.ts.map