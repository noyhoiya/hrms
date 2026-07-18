import { Router } from 'express';
import attendance_configController from '../controllers/attendance_config.controller';
import { limiter } from '../middlewares/rateLimiter';

const router = Router();

router.use(limiter);

router.post('/attendanceConfig', attendance_configController.createAttendanceConfig);
router.get('/attendanceConfig/:id', attendance_configController.getAttendanceConfigById);
router.get('/attendanceConfig/company/:id', attendance_configController.getAttendanceConfigByComId);
router.put('/attendanceConfig/:id', attendance_configController.updateAttendanceConfig);

export default router;