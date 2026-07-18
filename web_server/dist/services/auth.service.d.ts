declare class AuthService {
    register(userData: any): Promise<import("../models/user").user>;
    notifyEmail(appId: number, approverEmail: string, applicantName: string, reason: string): Promise<import("nodemailer/lib/smtp-transport").SentMessageInfo>;
    login(credentials: any): Promise<{
        user: import("../models/user").user;
        token: string;
        refreshToken: string;
    } | null>;
    refreshToken(token: string): Promise<{
        token: string;
        refreshToken: string;
    } | null>;
    logout(token: string): Promise<number>;
    private createRefreshToken;
}
declare const _default: AuthService;
export default _default;
//# sourceMappingURL=auth.service.d.ts.map