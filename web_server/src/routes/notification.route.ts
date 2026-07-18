import { notification } from './../models/notification';
import { Router } from "express";
import notificationController from "../controllers/notification.controller";
import { limiter } from "../middlewares/rateLimiter";

const router = Router();

router.use(limiter);

router.post('/notification', notificationController.createNotify);
router.get('/notification', notificationController.getAllNotify);
router.get('/notification/:id', notificationController.getNotifyById);
router.get('/notification/company/:companyId',notificationController.getNotifyByCompany);
router.get('/notification/n/:id', notificationController.getNewNotify);
router.get('/notification/r/:id', notificationController.getReadNotify);
router.patch('/notification/read/:id', notificationController.markAsRead);
router.put('/notification/:id', notificationController.updateNotify);


export default router;