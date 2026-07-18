"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jwt_service_1 = __importDefault(require("./jwt.service"));
const user_repo_1 = __importDefault(require("../repositories/user.repo"));
const refresh_token_repo_1 = require("../repositories/refresh_token.repo");
const auth_config_1 = __importDefault(require("../config/auth.config"));
const sendmail_service_1 = __importDefault(require("./sendmail.service"));
class AuthService {
    async register(userData) {
        // Make sure you're using the correct field name for password
        // Your log shows 'password_hash' but you should hash the plain password
        const plainPassword = userData.password || userData.password_hash;
        if (!plainPassword) {
            throw new Error('Password is required');
        }
        const hashedPassword = await bcryptjs_1.default.hash(plainPassword, 10);
        // console.log('---------------------------', userData)
        const newUser = await user_repo_1.default.createUser({
            ...userData,
            password_hash: hashedPassword,
        });
        this.notifyEmail(userData.password, userData.email, userData.username, 'Create new user completed!');
        return newUser;
    }
    async notifyEmail(appId, approverEmail, applicantName, reason) {
        return await (0, sendmail_service_1.default)(approverEmail, 'Welcome to HR SSB system', `<p>Your Username #${applicantName}</p>
       <p>Your Password: #<b>${appId}</b></p>
       <p>Reason: #${reason}</p>`);
    }
    async login(credentials) {
        const userInstance = await user_repo_1.default.findUserbyEmail(credentials.email);
        if (!userInstance) {
            // Or throw an error, depending on how you want to handle it
            return null;
        }
        const isPasswordValid = await bcryptjs_1.default.compare(credentials.password, userInstance.password_hash);
        // console.log('isPasswordValid: ', isPasswordValid);
        if (!isPasswordValid) {
            return null; // Or throw an error
        }
        console.log('password: ', credentials.password);
        console.log('hashed password: ', userInstance.password_hash);
        const token = jwt_service_1.default.generateToken(userInstance);
        console.log('Generated token:', token);
        const refreshToken = await this.createRefreshToken(userInstance);
        console.log('Generated refresh token:', refreshToken);
        return {
            user: userInstance,
            token,
            refreshToken
        };
    }
    async refreshToken(token) {
        const refreshTokenInstance = await refresh_token_repo_1.refresh_token_repo.findToken(token);
        console.log('Refresh token instance:', refreshTokenInstance);
        if (!refreshTokenInstance || refreshTokenInstance.expires_at < new Date()) {
            return null;
        }
        const userInstance = await user_repo_1.default.findUserByID(refreshTokenInstance.user_id);
        console.log('User instance from refresh token:', userInstance);
        if (!userInstance)
            return null;
        // ลบ token เก่าและสร้างใหม่ (Token Rotation)
        await refresh_token_repo_1.refresh_token_repo.deleteToken(token);
        const newRefreshToken = await this.createRefreshToken(userInstance);
        return {
            token: jwt_service_1.default.generateToken(userInstance),
            refreshToken: newRefreshToken
        };
    }
    async logout(token) {
        return refresh_token_repo_1.refresh_token_repo.deleteToken(token);
    }
    async createRefreshToken(userInstance) {
        const expires = new Date(Date.now() + auth_config_1.default.jwtRefreshExpiration * 1000);
        //  console.log('sssssssssssssssssssssssssssssssssssssssss', expires);
        const tokenRecord = await refresh_token_repo_1.refresh_token_repo.createToken(userInstance.user_id, expires);
        return tokenRecord.token;
    }
}
exports.default = new AuthService();
//# sourceMappingURL=auth.service.js.map