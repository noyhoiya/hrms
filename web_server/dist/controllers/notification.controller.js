"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const notifications_service_1 = require("../services/notifications.service");
const logger_1 = require("../utils/logger");
const ApiResponse_1 = require("../utils/ApiResponse");
class NotificationsController {
    createNotify = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const data = req.body;
            const new_Notification = await notifications_service_1.NotifyService.create(data);
            res.status(200).json(ApiResponse_1.ApiResponse.success('create Notifications successfully', new_Notification));
        }
        catch (error) {
            logger_1.logger.error('Error in createNotify controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while creating notification'));
        }
    });
    getAllNotify = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { searchText, limit, page, year, recipientId, companyId, getAllData } = req.query;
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
                recipientId: Number(recipientId),
                companyId: Number(companyId),
                getAllData: getAllData === 'true'
            };
            const result = await notifications_service_1.NotifyService.findAll(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Notification retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getAllNotify controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving notification'));
        }
    });
    getNotifyByCompany = (0, catchAsync_1.default)(async (req, res) => {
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
            const result = await notifications_service_1.NotifyService.findAll(options);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Notifications retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getNotifyByCompany controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving notification'));
        }
    });
    getNotifyById = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid Notifications ID'));
                return;
            }
            const notifications = await notifications_service_1.NotifyService.findById(Number(id));
            if (!notifications) {
                res.status(200).json(ApiResponse_1.ApiResponse.success('Notifications retrieved successfully', notifications));
            }
        }
        catch (error) {
            logger_1.logger.error('Error in getNotifyById controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving Notifications'));
        }
    });
    getNewNotify = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            const compIdRaw = req.query.compId;
            const compId = compIdRaw !== undefined ? Number(compIdRaw) : undefined;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid Notifications ID'));
                return;
            }
            const notifications = await notifications_service_1.NotifyService.find_Notification_New(Number(id), Number(compId));
            return res
                .status(200)
                .json(ApiResponse_1.ApiResponse.success('Notifications retrieved successfully', notifications ?? []));
        }
        catch (error) {
            logger_1.logger.error('Error in getNewNotify controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving Notifications'));
        }
    });
    getReadNotify = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            const compIdRaw = req.query.compId;
            const compId = compIdRaw !== undefined ? Number(compIdRaw) : undefined;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid Notifications ID'));
                return;
            }
            const notifications = await notifications_service_1.NotifyService.find_Notification_Read(Number(id), Number(compId));
            return res
                .status(200)
                .json(ApiResponse_1.ApiResponse.success('Notifications retrieved successfully', notifications ?? []));
        }
        catch (error) {
            logger_1.logger.error('Error in getReadNotify controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving Notifications'));
        }
    });
    updateNotify = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            const data = req.body;
            const update_notify = await notifications_service_1.NotifyService.update_notification(Number(id), data);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Notification updated successfully', update_notify));
        }
        catch (error) {
            logger_1.logger.error('Error in updateNotify controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while updating Notifications'));
        }
    });
    // controllers/notification.controller.ts
    markAsRead = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            // ตรวจสอบว่า id เป็นตัวเลข
            if (!id || isNaN(Number(id))) {
                return res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid Notification ID'));
            }
            const notificationId = Number(id);
            // เรียก service เพื่ออัปเดต
            const updatedNotification = await notifications_service_1.NotifyService.markAsRead(notificationId);
            if (!updatedNotification) {
                return res.status(404).json(ApiResponse_1.ApiResponse.error('Notification not found'));
            }
            return res
                .status(200)
                .json(ApiResponse_1.ApiResponse.success('Notification marked as read', updatedNotification));
        }
        catch (error) {
            logger_1.logger.error('Error in markAsRead controller:', error);
            return res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error'));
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
exports.default = new NotificationsController();
//# sourceMappingURL=notification.controller.js.map