"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const employee_controller_1 = __importDefault(require("../controllers/employee.controller"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
const router = (0, express_1.Router)();
// router.use('/employee', auth.protect);
router.post('/employee', (0, asyncHandler_1.default)(employee_controller_1.default.createEmployee));
router.get('/employee', (0, asyncHandler_1.default)(employee_controller_1.default.getAllEmployees));
router.get('/employee/company/:companyId', (0, asyncHandler_1.default)(employee_controller_1.default.getEmployeesByCompany));
router.get('/employee/:id', (0, asyncHandler_1.default)(employee_controller_1.default.getEmployeeById));
router.delete('/employee/:id', (0, asyncHandler_1.default)(employee_controller_1.default.deleteEmployee));
router.put('/employee/:id', (0, asyncHandler_1.default)(employee_controller_1.default.updateEmployee));
exports.default = router;
//# sourceMappingURL=employee.route.js.map