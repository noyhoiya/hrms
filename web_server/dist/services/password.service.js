"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PasswordService = void 0;
// src/services/password.service.ts
const bcryptjs_1 = __importDefault(require("bcryptjs"));
class PasswordService {
    static SALT_ROUNDS = 10; // Adjust based on your security needs
    /**
     * Hash a plain text password
     * @param plainPassword - The plain text password to hash
     * @returns Promise<string> - The hashed password
     */
    static async hashPassword(plainPassword) {
        try {
            const hashedPassword = await bcryptjs_1.default.hash(plainPassword, this.SALT_ROUNDS);
            return hashedPassword;
        }
        catch (error) {
            throw new Error('Error hashing password');
        }
    }
    /**
     * Compare a plain text password with a hashed password
     * @param plainPassword - The plain text password
     * @param hashedPassword - The hashed password to compare against
     * @returns Promise<boolean> - True if passwords match, false otherwise
     */
    static async comparePassword(plainPassword, hashedPassword) {
        try {
            const isMatch = await bcryptjs_1.default.compare(plainPassword, hashedPassword);
            return isMatch;
        }
        catch (error) {
            throw new Error('Error comparing password');
        }
    }
    /**
     * Synchronous version of hashPassword (use sparingly, blocks event loop)
     * @param plainPassword - The plain text password to hash
     * @returns string - The hashed password
     */
    static hashPasswordSync(plainPassword) {
        try {
            return bcryptjs_1.default.hashSync(plainPassword, this.SALT_ROUNDS);
        }
        catch (error) {
            throw new Error('Error hashing password');
        }
    }
    /**
     * Synchronous version of comparePassword (use sparingly, blocks event loop)
     * @param plainPassword - The plain text password
     * @param hashedPassword - The hashed password to compare against
     * @returns boolean - True if passwords match, false otherwise
     */
    static comparePasswordSync(plainPassword, hashedPassword) {
        try {
            return bcryptjs_1.default.compareSync(plainPassword, hashedPassword);
        }
        catch (error) {
            throw new Error('Error comparing password');
        }
    }
}
exports.PasswordService = PasswordService;
//# sourceMappingURL=password.service.js.map