"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const leave_type_service_1 = __importDefault(require("../services/leave_type.service"));
const logger_1 = require("../utils/logger");
const ApiResponse_1 = require("../utils/ApiResponse");
class leaveTypeController {
    createLeaveType = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const data = req.body;
            const newLeave_type = await leave_type_service_1.default.create(data);
            res.status(201).json(ApiResponse_1.ApiResponse.success('Leave Type created successfully', newLeave_type));
        }
        catch (error) {
            logger_1.logger.error('Error in createLeaveType controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while creating leaveType'));
        }
    });
    getLeaveTypes = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { searchText, limit, page, year, companyId, getAllData } = req.query;
            // Validate parameters
            const validationErrors = this.validateQueryParams(req.query);
            if (validationErrors.length > 0) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid query parameters', validationErrors));
                return;
            }
            const options = {
                search: searchText,
                limit: Number(limit),
                page: Number(page),
                year: Number(year),
                companyId: Number(companyId),
                getAllData: getAllData === 'true'
            };
            const result = await leave_type_service_1.default.findAll(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Leave_Type retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getAllLeaveType controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving leave_types'));
        }
    });
    getLeaveTypeByCompany = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { companyId } = req.params;
            const { limit, page, searchText } = req.query;
            if (!companyId || isNaN(Number(companyId))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid company ID'));
                return;
            }
            const options = {
                search: searchText,
                limit: Number(limit),
                page: Number(page),
                companyId: Number(companyId)
            };
            const result = await leave_type_service_1.default.findAll(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Company Leave_Type retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getLeaveTypeByCompany controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving company Leave_Type'));
        }
    });
    getLeaveTypeById = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid department ID'));
                return;
            }
            const leave_type = await leave_type_service_1.default.findById(Number(id));
            if (!leave_type) {
                res.status(404).json(ApiResponse_1.ApiResponse.error('Leave_Type not found'));
                return;
            }
            res.status(200).json(ApiResponse_1.ApiResponse.success('Leave_Type retrieved successfully', leave_type));
        }
        catch (error) {
            logger_1.logger.error('Error in getLeaveTypeById controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving leave_type'));
        }
    });
    updateLeaveType = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            const data = req.body;
            const updateLeaveType = await leave_type_service_1.default.update(Number(id), data);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Leave Type updated successfully', updateLeaveType));
        }
        catch (error) {
            logger_1.logger.error('Error in updateLeaveType controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while updating leave type'));
        }
    });
    /**
    * Validate query parameters
    */
    validateQueryParams(query) {
        const errors = [];
        if (query.limit && (isNaN(Number(query.limit)) || Number(query.limit) < 1)) {
            errors.push('Limit must be a positive number');
        }
        if (query.page && (isNaN(Number(query.page)) || Number(query.page) < 1)) {
            errors.push('Page must be a positive number');
        }
        if (query.year && (isNaN(Number(query.year)) || Number(query.year) < 1900 || Number(query.year) > new Date().getFullYear() + 10)) {
            errors.push('Year must be a valid year');
        }
        if (query.companyId && (isNaN(Number(query.companyId)) || Number(query.companyId) < 1)) {
            errors.push('Company ID must be a positive number');
        }
        if (query.getAllData && !['true', 'false'].includes(query.getAllData)) {
            errors.push('getAllData must be true or false');
        }
        return errors;
    }
}
exports.default = new leaveTypeController;
//# sourceMappingURL=leave_type.controller.js.map