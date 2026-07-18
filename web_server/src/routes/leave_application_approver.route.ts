import { Router } from "express";
import leave_application_approverController from "../controllers/leave_application_approver.controller";
import { limiter } from "../middlewares/rateLimiter";

const router = Router();

router.use(limiter);

router.post('/leaveApplicationApprover', leave_application_approverController.createLeaveApplicationApprover);
router.get('/leaveApplicationApprover', leave_application_approverController.getAllLeaveApplicationApprover);
router.get('/leaveApplicationApprover/:id', leave_application_approverController.getLeaveApplicationApproverById);
router.get('/leaveApplicationApprover/:appId/:approver_id', leave_application_approverController.getLeaveApplicationApproverByApplicationId);
router.get('/leaveApplicationApprover/employee/:employeeId', leave_application_approverController.getLeaveApplicationApproverByEmpId);
router.get('/leaveApplicationApprover/company/:companyId', leave_application_approverController.getLeaveApplicationApproverByCompany);
router.put('/leaveApplicationApprover/:id', leave_application_approverController.updateLeaveApplicationApprover);
// router.put('/leaveApplicationApprover/application/:app_id/approve/:approve_id', leave_application_approverController.updateStatusAndNotifyNext);

export default router;