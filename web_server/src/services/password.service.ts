// src/services/password.service.ts
import bcrypt from 'bcryptjs';

export class PasswordService {
  private static readonly SALT_ROUNDS = 10; // Adjust based on your security needs

  /**
   * Hash a plain text password
   * @param plainPassword - The plain text password to hash
   * @returns Promise<string> - The hashed password
   */
  static async hashPassword(plainPassword: string): Promise<string> {
    try {
      const hashedPassword = await bcrypt.hash(plainPassword, this.SALT_ROUNDS);
      return hashedPassword;
    } catch (error) {
      throw new Error('Error hashing password');
    }
  }

  /**
   * Compare a plain text password with a hashed password
   * @param plainPassword - The plain text password
   * @param hashedPassword - The hashed password to compare against
   * @returns Promise<boolean> - True if passwords match, false otherwise
   */
  static async comparePassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    try {
      const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
      return isMatch;
    } catch (error) {
      throw new Error('Error comparing password');
    }
  }

  /**
   * Synchronous version of hashPassword (use sparingly, blocks event loop)
   * @param plainPassword - The plain text password to hash
   * @returns string - The hashed password
   */
  static hashPasswordSync(plainPassword: string): string {
    try {
      return bcrypt.hashSync(plainPassword, this.SALT_ROUNDS);
    } catch (error) {
      throw new Error('Error hashing password');
    }
  }

  /**
   * Synchronous version of comparePassword (use sparingly, blocks event loop)
   * @param plainPassword - The plain text password
   * @param hashedPassword - The hashed password to compare against
   * @returns boolean - True if passwords match, false otherwise
   */
  static comparePasswordSync(plainPassword: string, hashedPassword: string): boolean {
    try {
      return bcrypt.compareSync(plainPassword, hashedPassword);
    } catch (error) {
      throw new Error('Error comparing password');
    }
  }
}