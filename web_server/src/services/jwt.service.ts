
import jwt, { JwtPayload } from 'jsonwebtoken';
import config from '../config/auth.config';
import { user } from '../models/user';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';


dotenv.config();


let privateKey: string;
let publicKey: string;

if (process.env.NODE_ENV === 'production') {
  // Production: use environment variables
  privateKey = process.env.PRIVATE_KEY || '';
  publicKey = process.env.PUBLIC_KEY || '';
} else {
  // Development: use files
  privateKey = fs.readFileSync(path.join(process.cwd(), 'private_key.pem'), 'utf8');
  publicKey = fs.readFileSync(path.join(process.cwd(), 'public_key.pem'), 'utf8');
}

if (!privateKey || !publicKey) {
  throw new Error('JWT keys not configured properly');
}

class JwtService {
    public static generateToken(user: user): string {
        const payload = {
            id: user.user_id,
            username: user.username,
            email: user.email,
            role: user.role_id,
        };
        console.log('Generating token for user:', payload);
        return jwt.sign(payload, privateKey, {
            expiresIn: config.jwtExpiration,
            algorithm: 'RS256',
            issuer: 'administrator',
            audience: 'All Audience',
        });
        // return jwt.sign(payload, config.secret as string, {
        //     expiresIn: config.jwtExpiration,
        //     algorithm: config.algorithm as jwt.Algorithm,
        // });
    }

    public static verifyToken(token: string): JwtPayload | null {
        try {
            return jwt.verify(token, publicKey, {
                algorithms: ['RS256'],
                issuer: 'administrator',
                audience: 'All Audience',            
            }) as JwtPayload;
        } catch (error) {
            return null;
        }
    }
}

export default JwtService;
