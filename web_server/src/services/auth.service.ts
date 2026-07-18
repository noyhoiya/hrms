import bcrypt from 'bcryptjs';
import JwtService from './jwt.service';
import userRepo from '../repositories/user.repo';
import { refresh_token_repo } from '../repositories/refresh_token.repo';
import config from '../config/auth.config';
import sendLeaveEmail from './sendmail.service';

class AuthService {
  async register(userData: any) {
    // Make sure you're using the correct field name for password
    // Your log shows 'password_hash' but you should hash the plain password
    const plainPassword = userData.password || userData.password_hash;
    
    if (!plainPassword) {
        throw new Error('Password is required');
    }
    const hashedPassword = await bcrypt.hash(plainPassword, 10);
    // console.log('---------------------------', userData)
    const newUser = await userRepo.createUser({
      ...userData,
      password_hash: hashedPassword,
    });
    this.notifyEmail(userData.password, userData.email, userData.username, 'Create new user completed!');

    return newUser;
  }
  async notifyEmail(appId: number, approverEmail: string, applicantName: string, reason: string) {
          return await sendLeaveEmail(
              approverEmail,
              'Welcome to HR SSB system',
              `<p>Your Username #${applicantName}</p>
       <p>Your Password: #<b>${appId}</b></p>
       <p>Reason: #${reason}</p>`
          );
      }

  async login(credentials: any) {
    const userInstance = await userRepo.findUserbyEmail(credentials.email);
    if (!userInstance) {
      // Or throw an error, depending on how you want to handle it
      return null; 
    }

    const isPasswordValid = await bcrypt.compare(credentials.password, userInstance.password_hash);
    // console.log('isPasswordValid: ', isPasswordValid);
    if (!isPasswordValid) {
      return null; // Or throw an error
    }
    console.log('password: ', credentials.password);
    console.log('hashed password: ', userInstance.password_hash);
    const token = JwtService.generateToken(userInstance);
    console.log('Generated token:', token)
    const refreshToken = await this.createRefreshToken(userInstance);
    console.log('Generated refresh token:', refreshToken);
    return { 
      user: userInstance,
      token,
      refreshToken 
    };
  }

  async refreshToken(token: string) {
    const refreshTokenInstance = await refresh_token_repo.findToken(token);
    console.log('Refresh token instance:', refreshTokenInstance);
    if (!refreshTokenInstance || refreshTokenInstance.expires_at < new Date()) {
      return null;
    }

    const userInstance = await userRepo.findUserByID(refreshTokenInstance.user_id);
    console.log('User instance from refresh token:', userInstance);
    if (!userInstance) return null;

    // ลบ token เก่าและสร้างใหม่ (Token Rotation)
    await refresh_token_repo.deleteToken(token);
    const newRefreshToken = await this.createRefreshToken(userInstance);

    return {
      token: JwtService.generateToken(userInstance),
      refreshToken: newRefreshToken
    };
  }

  async logout(token: string) {
    return refresh_token_repo.deleteToken(token);
  }

  private async createRefreshToken(userInstance: any) {
    const expires = new Date(Date.now() + config.jwtRefreshExpiration! * 1000);
    //  console.log('sssssssssssssssssssssssssssssssssssssssss', expires);
    const tokenRecord = await refresh_token_repo.createToken(
      userInstance.user_id, 
      expires
    );
    
    return tokenRecord.token;
  }
}

export default new AuthService();