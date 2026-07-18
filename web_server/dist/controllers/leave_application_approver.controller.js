"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const leave_application_approver_service_1 = __importDefault(require("../services/leave_application_approver.service"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const logger_1 = require("../utils/logger");
const ApiResponse_1 = require("../utils/ApiResponse");
class LeaveApplicationApproverController {
    createLeaveApplicationApprover = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const data = req.body;
            const newLeave_application_approver = await leave_application_approver_service_1.default.create(data);
            res.status(200).json(ApiResponse_1.ApiResponse.success('create leave application approver successfully', newLeave_application_approver));
        }
        catch (error) {
            logger_1.logger.error('Error in createLeaveApplicationApprover :', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while creating leave application approver'));
        }
    });
    getAllLeaveApplicationApprover = (0, catchAsync_1.default)(async (req, res) => {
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
            const result = await leave_application_approver_service_1.default.findAll(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Leave application approver retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getAllLeaveApplicationApprover controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving leave application approver'));
        }
    });
    getLeaveApplicationApproverByCompany = (0, catchAsync_1.default)(async (req, res) => {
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
            const result = await leave_application_approver_service_1.default.findAll(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Company Leave Application approver retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getLeaveApplicationApproverByCompany controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving company leave application approver'));
        }
    });
    getLeaveApplicationApproverById = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid Leave Application approver ID'));
                return;
            }
            const leave_application_approver = await leave_application_approver_service_1.default.findById(Number(id));
            if (!leave_application_approver) {
                res.status(200).json(ApiResponse_1.ApiResponse.success('Leave Application approver retrieved successfully', leave_application_approver));
            }
        }
        catch (error) {
            logger_1.logger.error('Error in getLeaveApplicationApproverById controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving leave application approver'));
        }
    });
    getLeaveApplicationApproverByApplicationId = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { appId, approver_id } = req.params;
            if (!appId || isNaN(Number(appId))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid Leave Application ID'));
                return;
            }
            if (!approver_id || isNaN(Number(approver_id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid Approver ID'));
                return;
            }
            const leave_application_approver = await leave_application_approver_service_1.default.findByApplicationId(Number(appId), Number(approver_id));
            if (!leave_application_approver) {
                res.status(200).json(ApiResponse_1.ApiResponse.success('Leave Application approver retrieved successfully', leave_application_approver));
            }
        }
        catch (error) {
            logger_1.logger.error('Error in getLeaveApplicationApproverByApplicationId controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving leave application approver by application ID'));
        }
    });
    getLeaveApplicationApproverByEmpId = (0, catchAsync_1.default)(async (req, res) => {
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
            const result = await leave_application_approver_service_1.default.findAll(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Employee Leave Application approver retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getLeaveApplicationApproverByEmpId controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving Employee leave application approver'));
        }
    });
    updateLeaveApplicationApprover = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            const { approver_id, status, reason } = req.body;
            console.log('this is id:', id);
            console.log('this is approve_id:', approver_id);
            console.log('this is status:', status);
            console.log('this is reason:', reason);
            //     const update_leave_application_approver = await leave_application_approverService.update(Number(id), data);
            //     res.status(200).json(ApiResponse.success('Leave Application approver updated successfully', update_leave_application_approver));
            // } catch (error) {
            //     logger.error('Error in updateLeaveApplicationApprover controller:', error);
            //     res.status(500).json(ApiResponse.error('Internal server error while updating leave application approver'));
            // }
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid Application ID'));
                return;
            }
            if (!approver_id || isNaN(Number(approver_id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid Approver ID'));
                return;
            }
            if (!['Approved', 'Rejected'].includes(status)) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Status must be either "Approved" or "Rejected"'));
                return;
            }
            const result = await leave_application_approver_service_1.default.updateStatusAndNotifyNext(Number(id), Number(approver_id), status, reason);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Leave Application approver status updated and next approver notified successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in updateStatusAndNotifyNext controller:', error);
            // 🔍 วิเคราะห์ error message เพื่อตอบ status ให้เหมาะสม
            const message = error.message || 'Unknown error';
            if (message.includes('Invalid Application ID') || message.includes('Invalid Approver ID')) {
                return res.status(400).json(ApiResponse_1.ApiResponse.error(message));
            }
            if (message.includes('not found for application') || message.includes('Approver not found')) {
                return res.status(404).json(ApiResponse_1.ApiResponse.error(message));
            }
            if (message.includes('ບໍ່ສາມາດອະນຸມັດໄດ້') || message.includes('ລໍຖ້າການອະນຸມັດ')) {
                return res.status(403).json(ApiResponse_1.ApiResponse.error(message)); // 403 = Forbidden
            }
            if (message.includes('already processed')) {
                return res.status(400).json(ApiResponse_1.ApiResponse.error('This request has already been processed.'));
            }
            // กรณีอื่น ๆ ที่เป็น error จากระบบจริง
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while updating status and notifying next approver'));
        }
    });
    // public updateStatusAndNotifyNext = catchAsync(async (req: Request, res: Response) => {
    //     try {
    //         const { app_id, approve_id } = req.params;
    //         const { status, reason } = req.body;
    //         if (!app_id || isNaN(Number(app_id))) {
    //             res.status(400).json(ApiResponse.error('Invalid Application ID'));
    //             return;
    //         }
    //         if (!approve_id || isNaN(Number(approve_id))) {
    //             res.status(400).json(ApiResponse.error('Invalid Approver ID'));
    //             return;
    //         }
    //         if (!['Approved', 'Rejected'].includes(status)) {
    //             res.status(400).json(ApiResponse.error('Status must be either "Approved" or "Rejected"'));
    //             return;
    //         }
    //         const result = await leave_application_approverService.updateStatusAndNotifyNext(
    //             Number(app_id),
    //             Number(approve_id),
    //             status as 'Approved' | 'Rejected',
    //             reason
    //         );
    //         res.status(200).json(ApiResponse.success('Leave Application approver status updated and next approver notified successfully', result));
    //     } catch (error) {
    //         logger.error('Error in updateStatusAndNotifyNext controller:', error);
    //         res.status(500).json(ApiResponse.error('Internal server error while updating status and notifying next approver'));
    //     }
    // });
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
exports.default = new LeaveApplicationApproverController();
//# sourceMappingURL=leave_application_approver.controller.js.map