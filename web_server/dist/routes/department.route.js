"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const department_controller_1 = __importDefault(require("../controllers/department.controller"));
const rateLimiter_1 = require("../middlewares/rateLimiter");
const router = (0, express_1.Router)();
// router.use('/departments', auth.protect);
router.use(rateLimiter_1.limiter);
router.post('/departments', department_controller_1.default.createDepartment);
router.get('/departments', department_controller_1.default.getDepartments);
router.get('/departments/company/:companyId', department_controller_1.default.getPositionsByCompany);
router.get('/departments/:id', department_controller_1.default.getDepartmentById);
router.put('/departments/:id', department_controller_1.default.updateDepartment);
exports.default = router;
//# sourceMappingURL=department.route.js.map