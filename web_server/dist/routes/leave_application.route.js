"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const leave_application_controller_1 = __importDefault(require("../controllers/leave_application.controller"));
const rateLimiter_1 = require("../middlewares/rateLimiter");
const router = (0, express_1.Router)();
router.use(rateLimiter_1.limiter);
router.post('/leaveApplication', leave_application_controller_1.default.createLeaveApplication);
router.get('/leaveApplication', leave_application_controller_1.default.getAllLeaveApplication);
router.get('/leaveApplication/:id', leave_application_controller_1.default.getLeaveApplicationById);
router.get('/leaveApplication/employee/:employeeId', leave_application_controller_1.default.getLeaveApplicationByEmpId);
router.get('/leaveApplication/company/:companyId', leave_application_controller_1.default.getLeaveApplicationByCompany);
router.put('/leaveApplication/:id', leave_application_controller_1.default.updateLeaveApplication);
// router.delete('/leaveApplication/:id', leaveApplicationController.delete);
router.get('/leaveStatus', leave_application_controller_1.default.getStatusLeave);
exports.default = router;
//# sourceMappingURL=leave_application.route.js.map