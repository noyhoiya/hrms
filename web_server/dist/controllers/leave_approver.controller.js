"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const leave_approver_service_1 = __importDefault(require("../services/leave_approver.service"));
const logger_1 = require("../utils/logger");
const ApiResponse_1 = require("../utils/ApiResponse");
const fk_1 = require("../utils/fk");
class LeaveApproverController {
    createLeaveApprover = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const data = req.body;
            data.department_id = (0, fk_1.toNullIfEmpty)(data.department_id);
            data.leave_type_id = (0, fk_1.toNullIfEmpty)(data.leave_type_id);
            const newLeave_approver = await leave_approver_service_1.default.create(data);
            res.status(200).json(ApiResponse_1.ApiResponse.success('create leave approver successfully', newLeave_approver));
        }
        catch (error) {
            logger_1.logger.error('Error in createLeaveApprover controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while creating leave approver'));
        }
    });
    getAllLeaveApprover = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { searchText, limit, page, year, employeeId, companyId, getAllData, } = req.query;
            //Validate parameters 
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
                employeeId: Number(employeeId),
                companyId: Number(companyId),
                getAllData: getAllData === 'true'
            };
            const result = await leave_approver_service_1.default.findAll(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Leave approver retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getAllLeaveApprover controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving leave approver'));
        }
    });
    getLeaveApproverByCompany = (0, catchAsync_1.default)(async (req, res) => {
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
            const result = await leave_approver_service_1.default.findAll(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Company Leave approver retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getLeaveApproverByCompany controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving company leave approver'));
        }
    });
    getLeaveApproverById = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid Leave approver ID'));
                return;
            }
            const leave_approver = await leave_approver_service_1.default.findById(Number(id));
            if (!leave_approver) {
                // Fixed: Return error response when not found
                res.status(404).json(ApiResponse_1.ApiResponse.error('Leave approver not found'));
                return; // Don't forget the return statement
            }
            // Success case: Return the found data
            res.status(200).json(ApiResponse_1.ApiResponse.success('Leave approver retrieved successfully', leave_approver));
        }
        catch (error) {
            logger_1.logger.error('Error in getLeaveApproverById controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving leave approver'));
        }
    });
    getLeaveApproveByEmpId = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { employeeId } = req.params;
            console.log('this employee_id is: ', employeeId);
            const { limit, page, searchText } = req.query;
            if (!employeeId || isNaN(Number(employeeId))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid Employee ID'));
                return;
            }
            const options = {
                search: searchText,
                limit: Number(limit),
                page: Number(page),
                employeeId: Number(employeeId)
            };
            const result = await leave_approver_service_1.default.findAll(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Employee Leave approver retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getLeaveApproveByEmpId controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving Employee leave approver'));
        }
    });
    updateLeaveApprove = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            const data = req.body;
            data.department_id = (0, fk_1.toNullIfEmpty)(data.department_id);
            data.leave_type_id = (0, fk_1.toNullIfEmpty)(data.leave_type_id);
            const update_leave_approver = await leave_approver_service_1.default.update(Number(id), data);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Leave approver updated successfully', update_leave_approver));
        }
        catch (error) {
            logger_1.logger.error('Error in updateLeaveApprover controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while updating leave approver'));
        }
    });
    isDeleteLeaveApprove = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            const data = await leave_approver_service_1.default.delete(Number(id));
            res.status(200).json(ApiResponse_1.ApiResponse.success('Leave approver deleted successfully', data));
        }
        catch (error) {
            logger_1.logger.error('Error in isDeleteLeaveApprove controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while deleting leave approver'));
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
exports.default = new LeaveApproverController();
//# sourceMappingURL=leave_approver.controller.js.map