import { db } from '../models/init-models';
import { v4 as uuidv4 } from 'uuid';

export class RefreshTokenRepository {
  async createToken(userId: number, expiresAt: Date) {
    try {
      const token = uuidv4();
      // console.log('Creating refresh token with data:', {
      //     user_id: userId,
      //     token: token.toString(),
      //     expires_at: expiresAt
      // });

      const result = await db.refresh_token.create({
        user_id: userId,
        token: token.toString(),
        expires_at: expiresAt,
        created_at: new Date()
      });

      if (!result) {
        throw new Error('Failed to create refresh token');
      }

      console.log('Refresh token created:', result.toJSON());
      return {
        token: token.toString(),
        expires_at: expiresAt
      };
    } catch (error) {
      console.error('Failed to create refresh token:', error);
      throw error;
    }
  }

  async findToken(token: string) {
    return db.refresh_token.findOne({
      where: { token },
      attributes: ['user_id', 'token', 'expires_at', 'created_at'],
      raw: true // Add this to get a plain object 
    });
  }

  async deleteToken(token: string) {
    return db.refresh_token.destroy({ where: { token } });
  }
}

export const refresh_token_repo = new RefreshTokenRepository();