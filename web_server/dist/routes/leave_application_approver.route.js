"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const leave_application_approver_controller_1 = __importDefault(require("../controllers/leave_application_approver.controller"));
const rateLimiter_1 = require("../middlewares/rateLimiter");
const router = (0, express_1.Router)();
router.use(rateLimiter_1.limiter);
router.post('/leaveApplicationApprover', leave_application_approver_controller_1.default.createLeaveApplicationApprover);
router.get('/leaveApplicationApprover', leave_application_approver_controller_1.default.getAllLeaveApplicationApprover);
router.get('/leaveApplicationApprover/:id', leave_application_approver_controller_1.default.getLeaveApplicationApproverById);
router.get('/leaveApplicationApprover/:appId/:approver_id', leave_application_approver_controller_1.default.getLeaveApplicationApproverByApplicationId);
router.get('/leaveApplicationApprover/employee/:employeeId', leave_application_approver_controller_1.default.getLeaveApplicationApproverByEmpId);
router.get('/leaveApplicationApprover/company/:companyId', leave_application_approver_controller_1.default.getLeaveApplicationApproverByCompany);
router.put('/leaveApplicationApprover/:id', leave_application_approver_controller_1.default.updateLeaveApplicationApprover);
// router.put('/leaveApplicationApprover/application/:app_id/approve/:approve_id', leave_application_approverController.updateStatusAndNotifyNext);
exports.default = router;
//# sourceMappingURL=leave_application_approver.route.js.map