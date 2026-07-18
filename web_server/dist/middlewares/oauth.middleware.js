"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const fs_1 = __importDefault(require("fs"));
const auth_config_1 = __importDefault(require("../config/auth.config"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const tokenBlacklist_service_1 = require("../services/tokenBlacklist.service");
const publicKey = process.env.PUBLIC_KEY?.replace(/\\n/g, '\n')
    ?? fs_1.default.readFileSync('./keys/public_key.pem', 'utf8');
class AuthMiddleware {
    static protect = (0, catchAsync_1.default)(async (req, res, next) => {
        try {
            const authHeader = req.headers['authorization'];
            const token = authHeader?.split(' ')[1];
            if (!token) {
                res.status(403).json({ error: 'No token provided' });
                return;
            }
            if ((0, tokenBlacklist_service_1.isTokenBlacklisted)(token)) {
                res.status(401).json({ error: 'Token is blacklisted' });
                return;
            }
            const decoded = jsonwebtoken_1.default.verify(token, publicKey, {
                algorithms: [auth_config_1.default.algorithm],
            });
            console.log('Token decoded===========================:', decoded); // ตรวจสอบ payload
            req.user = decoded;
            console.log('Decoded JWT payload----------------------------:', req.user);
            next();
        }
        catch (error) {
            console.error('Error verifying token:', error);
            res.status(401).json({ error: 'Invalid or expired token' });
        }
    });
}
exports.default = AuthMiddleware;
//# sourceMappingURL=oauth.middleware.js.map