"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const attendance_config_controller_1 = __importDefault(require("../controllers/attendance_config.controller"));
const rateLimiter_1 = require("../middlewares/rateLimiter");
const router = (0, express_1.Router)();
router.use(rateLimiter_1.limiter);
router.post('/attendanceConfig', attendance_config_controller_1.default.createAttendanceConfig);
router.get('/attendanceConfig/:id', attendance_config_controller_1.default.getAttendanceConfigById);
router.get('/attendanceConfig/company/:id', attendance_config_controller_1.default.getAttendanceConfigByComId);
router.put('/attendanceConfig/:id', attendance_config_controller_1.default.updateAttendanceConfig);
exports.default = router;
//# sourceMappingURL=attendance_config.route.js.map