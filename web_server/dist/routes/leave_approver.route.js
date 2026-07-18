"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const leave_approver_controller_1 = __importDefault(require("../controllers/leave_approver.controller"));
const rateLimiter_1 = require("../middlewares/rateLimiter");
const router = (0, express_1.Router)();
router.use(rateLimiter_1.limiter);
router.post('/leaveApprover', leave_approver_controller_1.default.createLeaveApprover);
router.get('/leaveApprover', leave_approver_controller_1.default.getAllLeaveApprover);
router.get('/leaveApprover/company/:companyId', leave_approver_controller_1.default.getLeaveApproverByCompany);
router.get('/leaveApprover/employee/:employeeId', leave_approver_controller_1.default.getLeaveApproveByEmpId);
router.get('/leaveApprover/:id', leave_approver_controller_1.default.getLeaveApproverById);
router.put('/leaveApprover/:id', leave_approver_controller_1.default.updateLeaveApprove);
router.delete('/leaveApprover/:id', leave_approver_controller_1.default.isDeleteLeaveApprove);
exports.default = router;
//# sourceMappingURL=leave_approver.route.js.map