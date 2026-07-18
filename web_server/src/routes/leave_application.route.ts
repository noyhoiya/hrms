
import { Router } from 'express';
import leaveApplicationController from '../controllers/leave_application.controller';
import { limiter } from '../middlewares/rateLimiter';

const router = Router();

router.use(limiter);

router.post('/leaveApplication', leaveApplicationController.createLeaveApplication);
router.get('/leaveApplication', leaveApplicationController.getAllLeaveApplication);
router.get('/leaveApplication/:id', leaveApplicationController.getLeaveApplicationById);
router.get('/leaveApplication/employee/:employeeId', leaveApplicationController.getLeaveApplicationByEmpId);
router.get('/leaveApplication/company/:companyId', leaveApplicationController.getLeaveApplicationByCompany);
router.put('/leaveApplication/:id', leaveApplicationController.updateLeaveApplication);
// router.delete('/leaveApplication/:id', leaveApplicationController.delete);
router.get('/leaveStatus', leaveApplicationController.getStatusLeave);

export default router;
