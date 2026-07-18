"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const attendance_config_service_1 = __importDefault(require("../services/attendance_config.service"));
const logger_1 = require("../utils/logger");
const ApiResponse_1 = require("../utils/ApiResponse");
class AttendanceConfigController {
    createAttendanceConfig = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const data = req.body;
            const createData = {
                ...data,
                employee_id: typeof data.employee_id === 'object'
                    ? data.employee_id || data.employee_id
                    : data.employee_id
            };
            const attendanceConfig = await attendance_config_service_1.default.create(createData);
            res.status(201).json(ApiResponse_1.ApiResponse.success('Attendance Config created successful', attendanceConfig));
        }
        catch (error) {
            logger_1.logger.error('Error in createAttendanceConfig controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while creating attendance Config'));
        }
    });
    getAttendanceConfigById = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid Attendance Config ID'));
                return;
            }
            const attendanceConfig = await attendance_config_service_1.default.findById(Number(id));
            if (!attendanceConfig) {
                res.status(404).json(ApiResponse_1.ApiResponse.error('Attendance Config not found'));
                return;
            }
            res.status(200).json(ApiResponse_1.ApiResponse.success('Attendance Config Retrieved successfully', attendanceConfig));
        }
        catch (error) {
            logger_1.logger.error('Error in getAttendanceConfigById controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving attendance record'));
        }
    });
    getAttendanceConfigByComId = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid Attendance Config ID'));
                return;
            }
            const attendanceConfig = await attendance_config_service_1.default.findByComId(Number(id));
            if (!attendanceConfig) {
                res.status(404).json(ApiResponse_1.ApiResponse.error('Attendance Config not found'));
                return;
            }
            res.status(200).json(ApiResponse_1.ApiResponse.success('Attendance Config Retrieved successfully', attendanceConfig));
        }
        catch (error) {
            logger_1.logger.error('Error in getAttendanceConfigById controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving attendance record'));
        }
    });
    updateAttendanceConfig = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            const data = req.body;
            const updateAttendanceConfig = await attendance_config_service_1.default.update(Number(id), data);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Attendance Config updated successfully', updateAttendanceConfig));
        }
        catch (error) {
            logger_1.logger.error('Error in updateAttendanceConfig controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while updating Attendance Config'));
        }
    });
}
exports.default = new AttendanceConfigController();
//# sourceMappingURL=attendance_config.controller.js.map