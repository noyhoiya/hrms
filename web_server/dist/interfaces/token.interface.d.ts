export interface TokenPayload {
    userId: number;
    roleId?: number;
}
export interface Tokens {
    access: {
        token: string;
        expires: Date;
    };
    refresh: {
        token: string;
        expires: Date;
    };
}
//# sourceMappingURL=token.interface.d.ts.map