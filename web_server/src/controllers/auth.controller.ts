import { refresh_token } from './../models/refresh_token';
import { Request, Response } from 'express';
import authService from '../services/auth.service';
import config from '../config/auth.config';
import { blacklistToken } from '../services/tokenBlacklist.service';

const isProd = process.env.NODE_ENV === 'production';
export default {
  async login(req: Request, res: Response) {
    try {
      console.log('Login request received:', req.body);
      const result = await authService.login(req.body);
      if (!result) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      console.log('token refresh_token successful:', result.refreshToken);
      // ตั้งค่า HTTP-only cookie สำหรับ refresh token
      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: isProd ? true : false,     // dev = false
        sameSite: isProd ? 'none' : 'lax', // dev = 'lax'
        maxAge: config.jwtRefreshExpiration! * 1000, // แปลงวันเป็นมิลลิวินาที
        path: '/refresh-token' // กำหนด path ที่จะส่ง cookie ไป
      });

      // ส่งเฉพาะ access token กลับไปใน response
      res.json({
        user: result.user,
        token: result.token,
        refreshToken: result.refreshToken // ส่ง refresh token กลับไปด้วย
      });
    } catch (error) {
      res.status(500).json({ message: 'Login failed' });
    }
  },

  async refreshToken(req: Request, res: Response) {
    try {
      // console.log('Cookie header:', req.headers.cookie);     // debug
      // console.log('Parsed cookies:', req.cookies.refreshToken);    
      // const refreshToken =  req.cookies.refreshToken;
      // const tokenFromHeader = req.headers['x-refresh-token'];
      // const tokenFromBody = req.body?.refreshToken;
      const refreshToken = req.headers['x-refresh-token']?.toString().trim();
      console.log('Refresh token received:', refreshToken);
      if (!refreshToken) {
        return res.status(401).json({ message: 'Refresh token required' });
      }

      const result = await authService.refreshToken(refreshToken);
      console.log('Refresh token result:', result);
      if (!result) {
        return res.status(401).json({ message: 'Invalid refresh token' });
      }

      // ตั้งค่า cookie ใหม่สำหรับ refresh token ใหม่
      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: isProd ? true : false,     // dev = false
        sameSite: isProd ? 'none' : 'lax', // dev = 'lax'
        maxAge: config.jwtRefreshExpiration! * 1000,
        path: '/refresh-token'
      });

      res.json({ token: result.token, refreshToken: result.refreshToken });
    } catch (error) {
      res.status(500).json({ message: 'Token refresh failed' });
    }
  },

  async logout(req: Request, res: Response) {
    try {
      const token = req.headers.authorization?.split(' ')[1];
      if (token) {
        blacklistToken(token);
      }
      const refreshToken = req.cookies?.refreshToken;
      if (refreshToken) {
        await authService.logout(refreshToken);
      }

      // ลบ cookie
      res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: false,
        sameSite: 'lax', // ใช้ 'none' ถ้าใช้ HTTPS
        path: '/refresh-token'
      });

      res.json({ message: 'Logout successful' });
    } catch (error) {
      res.status(500).json({ message: 'Logout failed' });
    }
  }
};