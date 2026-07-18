

import { Router } from 'express';
import leaveApproverController from '../controllers/leave_approver.controller';
import { limiter } from '../middlewares/rateLimiter';

const router = Router();


router.use(limiter);

router.post('/leaveApprover', leaveApproverController.createLeaveApprover);
router.get('/leaveApprover', leaveApproverController.getAllLeaveApprover);
router.get('/leaveApprover/company/:companyId', leaveApproverController.getLeaveApproverByCompany);
router.get('/leaveApprover/employee/:employeeId', leaveApproverController.getLeaveApproveByEmpId);
router.get('/leaveApprover/:id', leaveApproverController.getLeaveApproverById);
router.put('/leaveApprover/:id', leaveApproverController.updateLeaveApprove);
router.delete('/leaveApprover/:id', leaveApproverController.isDeleteLeaveApprove);

export default router;
