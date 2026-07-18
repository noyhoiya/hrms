
import { Router } from 'express';
import authController from '../controllers/auth.controller';

import asyncHandler from '../utils/asyncHandler';

const router = Router();

router.post('/logout', asyncHandler(authController.logout));
router.post('/login', asyncHandler(authController.login));
router.post('/refresh-token', asyncHandler(authController.refreshToken));

export default router;
