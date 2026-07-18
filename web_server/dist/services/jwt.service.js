"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const auth_config_1 = __importDefault(require("../config/auth.config"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
let privateKey;
let publicKey;
if (process.env.NODE_ENV === 'production') {
    // Production: use environment variables
    privateKey = process.env.PRIVATE_KEY || '';
    publicKey = process.env.PUBLIC_KEY || '';
}
else {
    // Development: use files
    privateKey = fs_1.default.readFileSync(path_1.default.join(process.cwd(), 'private_key.pem'), 'utf8');
    publicKey = fs_1.default.readFileSync(path_1.default.join(process.cwd(), 'public_key.pem'), 'utf8');
}
if (!privateKey || !publicKey) {
    throw new Error('JWT keys not configured properly');
}
class JwtService {
    static generateToken(user) {
        const payload = {
            id: user.user_id,
            username: user.username,
            email: user.email,
            role: user.role_id,
        };
        console.log('Generating token for user:', payload);
        return jsonwebtoken_1.default.sign(payload, privateKey, {
            expiresIn: auth_config_1.default.jwtExpiration,
            algorithm: 'RS256',
            issuer: 'administrator',
            audience: 'All Audience',
        });
        // return jwt.sign(payload, config.secret as string, {
        //     expiresIn: config.jwtExpiration,
        //     algorithm: config.algorithm as jwt.Algorithm,
        // });
    }
    static verifyToken(token) {
        try {
            return jsonwebtoken_1.default.verify(token, publicKey, {
                algorithms: ['RS256'],
                issuer: 'administrator',
                audience: 'All Audience',
            });
        }
        catch (error) {
            return null;
        }
    }
}
exports.default = JwtService;
//# sourceMappingURL=jwt.service.js.map