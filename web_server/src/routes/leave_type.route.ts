import { Router } from "express";
import leave_typeController from "../controllers/leave_type.controller";
import { limiter } from "../middlewares/rateLimiter";

const router = Router();

router.use(limiter);

router.post('/leaveType', leave_typeController.createLeaveType);
router.get('/leaveType', leave_typeController.getLeaveTypes);
router.get('/leaveType/company/:companyId', leave_typeController.getLeaveTypeByCompany);
router.get('/leaveType/:id', leave_typeController.getLeaveTypeById);
router.put('/leaveType/:id', leave_typeController.updateLeaveType);

export default router;