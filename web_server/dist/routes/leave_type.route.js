"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const leave_type_controller_1 = __importDefault(require("../controllers/leave_type.controller"));
const rateLimiter_1 = require("../middlewares/rateLimiter");
const router = (0, express_1.Router)();
router.use(rateLimiter_1.limiter);
router.post('/leaveType', leave_type_controller_1.default.createLeaveType);
router.get('/leaveType', leave_type_controller_1.default.getLeaveTypes);
router.get('/leaveType/company/:companyId', leave_type_controller_1.default.getLeaveTypeByCompany);
router.get('/leaveType/:id', leave_type_controller_1.default.getLeaveTypeById);
router.put('/leaveType/:id', leave_type_controller_1.default.updateLeaveType);
exports.default = router;
//# sourceMappingURL=leave_type.route.js.map