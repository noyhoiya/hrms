
/// <reference path="../types/custom.d.ts" />
import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { Op } from 'sequelize';
import fs from 'fs';
import config from "../config/auth.config";
import catchAsync from "../utils/catchAsync";
import { db } from "../models/init-models";
import { isTokenBlacklisted } from "../services/tokenBlacklist.service";

const publicKey = process.env.PUBLIC_KEY?.replace(/\\n/g, '\n')
  ?? fs.readFileSync('./keys/public_key.pem', 'utf8');

declare global {
  namespace Express {
    interface Request {
      // ระบุประเภทของข้อมูล user ที่คาดว่าจะอยู่ใน JWT payload
      // เช่น id (user_id), email, role (role_id)
      user?: JwtPayload & { id: number; email: string; role: number; };
    }
  }
}

class AuthMiddleware {
    public static protect = catchAsync(async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const authHeader = req.headers['authorization'];
            const token = authHeader?.split(' ')[1];

            if (!token) {
                res.status(403).json({ error: 'No token provided' });
                return;
            }

            if (isTokenBlacklisted(token)) {
                res.status(401).json({ error: 'Token is blacklisted' });
                return;
            }

            const decoded = jwt.verify(token, publicKey, {
                algorithms: [config.algorithm as jwt.Algorithm],
            }) as JwtPayload;

            console.log('Token decoded===========================:', decoded); // ตรวจสอบ payload
            req.user = decoded;
            console.log('Decoded JWT payload----------------------------:', req.user);
            next();
        } catch (error) {
            console.error('Error verifying token:', error);
            res.status(401).json({ error: 'Invalid or expired token' });
        }
    })

}

export default AuthMiddleware;

