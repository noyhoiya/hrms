interface Config {
    secret?: string;
    refresh?: string;
    algorithm?: string;
    expiresIn?: string;
    refreshTokenExpiresIn?: string;
    jwtExpiration?: number;
    jwtRefreshExpiration?: number;
}
declare const config: Config;
export default config;
//# sourceMappingURL=auth.config.d.ts.map