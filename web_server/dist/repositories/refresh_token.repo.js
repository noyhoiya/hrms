"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.refresh_token_repo = exports.RefreshTokenRepository = void 0;
const init_models_1 = require("../models/init-models");
const uuid_1 = require("uuid");
class RefreshTokenRepository {
    async createToken(userId, expiresAt) {
        try {
            const token = (0, uuid_1.v4)();
            // console.log('Creating refresh token with data:', {
            //     user_id: userId,
            //     token: token.toString(),
            //     expires_at: expiresAt
            // });
            const result = await init_models_1.db.refresh_token.create({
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
        }
        catch (error) {
            console.error('Failed to create refresh token:', error);
            throw error;
        }
    }
    async findToken(token) {
        return init_models_1.db.refresh_token.findOne({
            where: { token },
            attributes: ['user_id', 'token', 'expires_at', 'created_at'],
            raw: true // Add this to get a plain object 
        });
    }
    async deleteToken(token) {
        return init_models_1.db.refresh_token.destroy({ where: { token } });
    }
}
exports.RefreshTokenRepository = RefreshTokenRepository;
exports.refresh_token_repo = new RefreshTokenRepository();
//# sourceMappingURL=refresh_token.repo.js.map