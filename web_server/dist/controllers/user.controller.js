"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_repo_1 = __importDefault(require("../repositories/user.repo"));
const response_1 = require("../utils/response");
// import { PaginationQuery } from "../interfaces/pagination";
const auth_service_1 = __importDefault(require("../services/auth.service"));
const logger_1 = require("../utils/logger");
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
const password_service_1 = require("../services/password.service");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class UserController {
    getUsers = (0, asyncHandler_1.default)(async (req, res) => {
        try {
            const { searchText = '', limit = 10, page = 1, key = '' } = req.query;
            const parsedLimit = parseInt(String(limit), 10) || 10;
            const parsedPage = parseInt(String(page), 10) || 1;
            const response = await user_repo_1.default.findAllUsers(searchText, parsedLimit, parsedPage, key);
            res.status(200).json({
                total: response.total,
                currentPage: response.currentPage,
                data: response.data,
                message: 'Users fetched successfully'
            });
        }
        catch (error) {
            logger_1.logger.error('Error fetching users:', error);
            (0, response_1.createResponse)(res, 500, 'Internal server error');
        }
    });
    getMe = (0, asyncHandler_1.default)(async (req, res) => {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith('Bearer ')) {
                return res.status(401).json({ error: 'Authorization header is required' });
            }
            console.log('Authorization header:', authHeader);
            const token = authHeader.split(' ')[1];
            let decodedToken;
            if (!process.env.PUBLIC_KEY) {
                throw new Error('PRIVATE_KEY environment variable is not defined');
            }
            try {
                decodedToken = jsonwebtoken_1.default.verify(token, process.env.PUBLIC_KEY, {
                    algorithms: ['RS256'],
                });
                console.log('Decoded token:', decodedToken);
            }
            catch (error) {
                return res.status(401).json({ error: 'Invalid or expired token' });
            }
            const userId = decodedToken.id;
            const user = await user_repo_1.default.findUserByID(Number(userId));
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }
            res.json(user);
        }
        catch (error) {
            res.status(500).json({ error: 'Internal server error' });
            logger_1.logger.error('Error fetching user profile:', error);
        }
    });
    getUserById = (0, asyncHandler_1.default)(async (req, res) => {
        try {
            const userId = req.params.id;
            const response = await user_repo_1.default.findUserByID(Number(userId));
            if (!response) {
                return res.status(404).json({ error: 'User not found' });
            }
            (0, response_1.createResponse)(res, 200, 'User fetched successfully', response);
        }
        catch (error) {
            logger_1.logger.error('Error fetching user by ID:', error);
            (0, response_1.createResponse)(res, 500, 'Internal server error');
        }
    });
    getUserByEmpId = (0, asyncHandler_1.default)(async (req, res) => {
        try {
            const userId = req.params.id;
            const response = await user_repo_1.default.findUserByEmpID(Number(userId));
            if (!response) {
                return res.status(404).json({ error: 'User not found' });
            }
            (0, response_1.createResponse)(res, 200, 'User fetched successfully', response);
        }
        catch (error) {
            logger_1.logger.error('Error fetching user by ID:', error);
            (0, response_1.createResponse)(res, 500, 'Internal server error');
        }
    });
    createUser = (0, asyncHandler_1.default)(async (req, res) => {
        try {
            const userData = req.body;
            const response = await user_repo_1.default.findUserbyEmail(userData.email);
            if (response) {
                return res.status(400).json({ error: 'User already exists' });
            }
            const newUser = await auth_service_1.default.register(userData);
            (0, response_1.createResponse)(res, 201, 'User created successfully', newUser);
        }
        catch (error) {
            logger_1.logger.error('Error creating user:', error);
            (0, response_1.createResponse)(res, 500, 'Internal server error');
        }
    });
    updateUser = (0, asyncHandler_1.default)(async (req, res) => {
        try {
            const userId = req.params.id;
            const userData = req.body;
            const response = await user_repo_1.default.findUserByID(Number(userId));
            if (!response) {
                return res.status(400).json({ error: 'User not found' });
            }
            const ExistMail = await user_repo_1.default.findUserbyEmail(userData.email);
            if (ExistMail) {
                return res.status(400).json({ error: 'This Email already used!!' });
            }
            const UpdateUser = await user_repo_1.default.updateUser(Number(userId), userData);
            (0, response_1.createResponse)(res, 200, 'User updated successfully', UpdateUser);
        }
        catch (error) {
            logger_1.logger.error('Error updating user:', error);
            (0, response_1.createResponse)(res, 500, 'Internal server error');
        }
    });
    changePassword = (0, asyncHandler_1.default)(async (req, res) => {
        try {
            const userId = req.user?.id;
            console.log('User ID from token:', req.user?.id);
            // ตรวจสอบว่ามี userId หรือไม่
            if (!userId || isNaN(Number(userId))) {
                return res.status(401).json({ error: 'Invalid user ID from token' });
            }
            const { oldPassword, newPassword } = req.body;
            console.log('Current password:', oldPassword);
            const response = await user_repo_1.default.findUserByID(Number(userId));
            if (!response) {
                return res.status(400).json({ error: 'User not found' });
            }
            console.log('Stored password hash:', response.password_hash);
            const password_check = await password_service_1.PasswordService.comparePassword(oldPassword, response.password_hash);
            if (!password_check) {
                return res.status(400).json({ error: 'Password not match' });
            }
            const Result = await user_repo_1.default.changeUserPassword(Number(userId), oldPassword, newPassword);
            (0, response_1.createResponse)(res, 200, 'Password updated successfully', Result);
        }
        catch (error) {
            logger_1.logger.error('Error changing password user:', error);
            (0, response_1.createResponse)(res, 500, 'Internal server error');
        }
    });
}
exports.default = new UserController();
//# sourceMappingURL=user.controller.js.map