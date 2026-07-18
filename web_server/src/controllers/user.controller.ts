import { userId } from './../models/user';
// import { getPaginationParams, createPaginationResponse } from './../utils/pagination';
import { Request, Response } from "express";
import userRepo from '../repositories/user.repo';
import { createResponse } from "../utils/response";
import { Op } from "sequelize";
// import { PaginationQuery } from "../interfaces/pagination";
import authService from '../services/auth.service';
import config from '../config/auth.config';
import { logger } from "../utils/logger";
import asyncHandler from '../utils/asyncHandler';
import bcrypt from 'bcryptjs';
import { PasswordService } from '../services/password.service';
import jwt, { JwtPayload } from 'jsonwebtoken';

class UserController {

    public getUsers = asyncHandler(async (req: Request, res: Response) => {
        try {
            const { searchText = '', limit = 10, page = 1, key = '' } = req.query;

            const parsedLimit = parseInt(String(limit), 10) || 10;
            const parsedPage = parseInt(String(page), 10) || 1;

            const response = await userRepo.findAllUsers(
                searchText as string,
                parsedLimit,
                parsedPage,
                key as string
            );

            res.status(200).json({
                total: response.total,
                currentPage: response.currentPage,
                data: response.data,
                message: 'Users fetched successfully'
            });


        } catch (error) {
            logger.error('Error fetching users:', error);
            createResponse(res, 500, 'Internal server error');
        }

    })

    public getMe = asyncHandler(async (req: Request, res: Response) => {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith('Bearer ')) {
                return res.status(401).json({ error: 'Authorization header is required' });
            }
            console.log('Authorization header:', authHeader);
            const token = authHeader.split(' ')[1];
            let decodedToken: any;
            if (!process.env.PUBLIC_KEY) {
                throw new Error('PRIVATE_KEY environment variable is not defined');
            }
            try {
                decodedToken = jwt.verify(token, process.env.PUBLIC_KEY, {
                    algorithms: ['RS256'],
                }) as JwtPayload;
                console.log('Decoded token:', decodedToken);
            } catch (error) {
                return res.status(401).json({ error: 'Invalid or expired token' });
            }
            const userId = decodedToken.id;
            const user = await userRepo.findUserByID(Number(userId));
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }
            res.json(user)
        } catch (error) {
            res.status(500).json({ error: 'Internal server error' });
            logger.error('Error fetching user profile:', error);
        }
    })

    public getUserById = asyncHandler(async (req: Request, res: Response) => {
        try {
            const userId = req.params.id;
            const response = await userRepo.findUserByID(Number(userId));

            if (!response) {
                return res.status(404).json({ error: 'User not found' });
            }

            createResponse(res, 200, 'User fetched successfully', response);
        } catch (error) {
            logger.error('Error fetching user by ID:', error);
            createResponse(res, 500, 'Internal server error');
        }

    })

    public getUserByEmpId = asyncHandler(async (req: Request, res: Response) => {
        try {
            const userId = req.params.id;
            const response = await userRepo.findUserByEmpID(Number(userId));

            if (!response) {
                return res.status(404).json({ error: 'User not found' });
            }

            createResponse(res, 200, 'User fetched successfully', response);
        } catch (error) {
            logger.error('Error fetching user by ID:', error);
            createResponse(res, 500, 'Internal server error');
        }

    })

    public createUser = asyncHandler(async (req: Request, res: Response) => {
        try {
            const userData = req.body;
            const response = await userRepo.findUserbyEmail(userData.email);
            if (response) {
                return res.status(400).json({ error: 'User already exists' });
            }
            const newUser = await authService.register(userData);
            createResponse(res, 201, 'User created successfully', newUser);
        } catch (error) {
            logger.error('Error creating user:', error);
            createResponse(res, 500, 'Internal server error');

        }
    })

    public updateUser = asyncHandler(async (req: Request, res: Response) => {
        try {
            const userId = req.params.id;
            const userData = req.body;

            const response = await userRepo.findUserByID(Number(userId));
            if (!response) {
                return res.status(400).json({ error: 'User not found' });
            }

            const ExistMail = await userRepo.findUserbyEmail(userData.email);
            if (ExistMail) {
                return res.status(400).json({ error: 'This Email already used!!' });
            }

            const UpdateUser = await userRepo.updateUser(Number(userId), userData);
            createResponse(res, 200, 'User updated successfully', UpdateUser);

        } catch (error) {
            logger.error('Error updating user:', error);
            createResponse(res, 500, 'Internal server error');
        }
    })


    public changePassword = asyncHandler(async (req: Request, res: Response) => {
        try {
            const userId = req.user?.id;
            console.log('User ID from token:', req.user?.id);
            // ตรวจสอบว่ามี userId หรือไม่
            if (!userId || isNaN(Number(userId))) {
                return res.status(401).json({ error: 'Invalid user ID from token' });
            }
            const { oldPassword, newPassword } = req.body;
            
            console.log('Current password:', oldPassword);
            const response = await userRepo.findUserByID(Number(userId));
            if (!response) {
                return res.status(400).json({ error: 'User not found' });
            }

            console.log('Stored password hash:', response.password_hash);
            const password_check = await PasswordService.comparePassword(oldPassword, response.password_hash);
            if (!password_check) {
                return res.status(400).json({ error: 'Password not match' });
            }

            const Result = await userRepo.changeUserPassword(Number(userId), oldPassword, newPassword);
            createResponse(res, 200, 'Password updated successfully', Result)

        } catch (error) {
            logger.error('Error changing password user:', error)
            createResponse(res, 500, 'Internal server error');
        }
    })

}


export default new UserController(); 