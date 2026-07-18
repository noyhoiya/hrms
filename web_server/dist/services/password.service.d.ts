export declare class PasswordService {
    private static readonly SALT_ROUNDS;
    /**
     * Hash a plain text password
     * @param plainPassword - The plain text password to hash
     * @returns Promise<string> - The hashed password
     */
    static hashPassword(plainPassword: string): Promise<string>;
    /**
     * Compare a plain text password with a hashed password
     * @param plainPassword - The plain text password
     * @param hashedPassword - The hashed password to compare against
     * @returns Promise<boolean> - True if passwords match, false otherwise
     */
    static comparePassword(plainPassword: string, hashedPassword: string): Promise<boolean>;
    /**
     * Synchronous version of hashPassword (use sparingly, blocks event loop)
     * @param plainPassword - The plain text password to hash
     * @returns string - The hashed password
     */
    static hashPasswordSync(plainPassword: string): string;
    /**
     * Synchronous version of comparePassword (use sparingly, blocks event loop)
     * @param plainPassword - The plain text password
     * @param hashedPassword - The hashed password to compare against
     * @returns boolean - True if passwords match, false otherwise
     */
    static comparePasswordSync(plainPassword: string, hashedPassword: string): boolean;
}
//# sourceMappingURL=password.service.d.ts.map