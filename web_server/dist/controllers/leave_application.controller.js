"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const leave_application_approver_repo_1 = __importDefault(require("../repositories/leave_application_approver.repo"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const leave_application_service_1 = __importDefault(require("../services/leave_application.service"));
const logger_1 = require("../utils/logger");
const ApiResponse_1 = require("../utils/ApiResponse");
// import sendMail from '../services/sendmail.service';
// import { createResponse } from '../utils/response';
class LeaveApplicationController {
    createLeaveApplication = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const data = req.body;
            const createData = {
                ...data,
                employee_id: typeof data.employee_id === 'object'
                    ? data.employee_id || data.employee_id
                    : data.employee_id
            };
            const newLeave_Application = await leave_application_service_1.default.create(createData);
            if (newLeave_Application) {
                await leave_application_approver_repo_1.default.createFromLeaveApplication(newLeave_Application.application_id);
            }
            res.status(200).json(ApiResponse_1.ApiResponse.success('create leave application successfully', newLeave_Application));
        }
        catch (error) {
            logger_1.logger.error('Error in createLeaveApplication controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while creating leave application'));
        }
    });
    getAllLeaveApplication = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { searchText, limit, page, year, employeeId, companyId, getAllData } = req.query;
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
                employeeId: Number(employeeId),
                companyId: Number(companyId),
                getAllData: getAllData === 'true'
            };
            const result = await leave_application_service_1.default.findAll(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Leave application retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getAllLeaveApplication controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving leave application'));
        }
    });
    getLeaveApplicationByCompany = (0, catchAsync_1.default)(async (req, res) => {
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
            const result = await leave_application_service_1.default.findAll(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Company Leave Application retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getLeaveApplicationByCompany controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving company leave application'));
        }
    });
    getLeaveApplicationById = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid Leave Application ID'));
                return;
            }
            const leave_application = await leave_application_service_1.default.findById(Number(id));
            if (!leave_application) {
                res.status(200).json(ApiResponse_1.ApiResponse.success('Leave Application retrieved successfully', leave_application));
            }
        }
        catch (error) {
            logger_1.logger.error('Error in getLeaveApplicationById controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving leave application'));
        }
    });
    getLeaveApplicationByEmpId = (0, catchAsync_1.default)(async (req, res) => {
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
            const result = await leave_application_service_1.default.findAll(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Employee Leave Application retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getLeaveApplicationByEmpId controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving Employee leave application'));
        }
    });
    getStatusLeave = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { employeeId, applicationId, companyId, getAllData } = req.query;
            // Validate parameters 
            const validationErrors = this.validateQueryParams(req.query);
            if (validationErrors.length > 0) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid query parameters', validationErrors));
                return;
            }
            const toNum = (v) => {
                if (v === undefined || v === null || v === '')
                    return undefined;
                const n = Number(v);
                return Number.isFinite(n) ? n : undefined;
            };
            const toBool = (v) => {
                if (v === true)
                    return true;
                const s = String(v).toLowerCase();
                return s === 'true' || s === '1' || s === 'yes';
            };
            const options = {
                employeeId: toNum(employeeId),
                applicationId: toNum(applicationId),
                companyId: toNum(companyId),
                getAllData: getAllData === 'true'
            };
            const result = await leave_application_service_1.default.statusApplication(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Status Application retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getStatusLeave controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving Status Application'));
        }
    });
    getStatusLeaveByEmpId = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { employeeId } = req.params;
            // Validate parameters 
            const validationErrors = this.validateQueryParams(req.query);
            if (validationErrors.length > 0) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid query parameters', validationErrors));
                return;
            }
            const options = {
                employeeId: Number(employeeId)
            };
            const result = await leave_application_service_1.default.statusApplication(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Status Application retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getStatusLeave controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving Status Application'));
        }
    });
    updateLeaveApplication = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            const data = req.body;
            const update_leave_application = await leave_application_service_1.default.update(Number(id), data);
            // if (update_leave_application) {
            //   console.log('update leave_application table: ', update_leave_application);
            //    const searchEmployee = await employeeRepo.findEmployeeById(Number(update_leave_application.dataValues.employee_id));
            //    const departmentId = searchEmployee?.dataValues.department_id;
            //   // console.log("get access to department :", departmentId); 
            //   const approver = update_leave_application?.dataValues.approved_by;
            //   if (update_leave_application && approver != null) {
            //     const approver_order = await leave_approverService.findByEmpID(Number(approver));
            //     if (approver_order) {
            //        const getApprover_order = approver_order[0];
            //         const data = [{
            //           application_id: update_leave_application.dataValues.application_id,
            //           approver_id: approver,
            //           approver_order: getApprover_order,
            //         }]
            //     }
            //   }
            // } 
            res.status(200).json(ApiResponse_1.ApiResponse.success('Leave Application updated successfully', update_leave_application));
        }
        catch (error) {
            logger_1.logger.error('Error in updateLeaveApplication controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while updating leave application'));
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
exports.default = new LeaveApplicationController();
//# sourceMappingURL=leave_application.controller.js.map