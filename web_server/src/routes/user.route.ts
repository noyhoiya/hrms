import { Router } from 'express';
import userController from '../controllers/user.controller';
import auth from '../middlewares/oauth.middleware'
import { user } from '../models/user';


const router = Router();

// router.use('/user', auth.protect);
router.post('/user', auth.protect, userController.createUser);
router.get('/user', userController.getUsers);
router.get('/user/me', auth.protect, userController.getMe);
router.get('/user/:id', userController.getUserById);
router.get('/user/employee/:id', userController.getUserByEmpId);
router.put('/user/change-password', auth.protect, userController.changePassword);
router.put('/user/:id', userController.updateUser);



export default router;