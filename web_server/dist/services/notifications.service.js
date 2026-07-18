"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotifyService = exports.NotificationsService = void 0;
const notifications_repo_1 = require("../repositories/notifications.repo");
const logger_1 = require("../utils/logger");
class NotificationsService {
    async create(data) {
        return await notifications_repo_1.notificationRepo.create(data);
    }
    async findAll(Options) {
        const page = Options?.page || 1;
        const limit = Options?.limit || 10;
        const searchText = Options?.search || '';
        const year = Options?.year || 0;
        const recipientId = Options?.employeeId;
        const companyId = Options?.companyId;
        const getAllData = Options?.getAllData;
        const Notifications = await notifications_repo_1.notificationRepo.findAll(searchText, limit, page, year, recipientId, companyId, getAllData);
        if (!Notifications) {
            logger_1.logger.error('Notification not found');
        }
        return Notifications;
    }
    async findById(id) {
        return await notifications_repo_1.notificationRepo.findById(id);
    }
    async find_Notification_Read(id, compId) {
        return await notifications_repo_1.notificationRepo.find_Read(id, compId);
    }
    async find_Notification_New(id, compId) {
        return await notifications_repo_1.notificationRepo.find_New_coming(id, compId);
    }
    async update_notification(id, data) {
        return await notifications_repo_1.notificationRepo.update(id, data);
    }
    async markAsRead(id) {
        return await notifications_repo_1.notificationRepo.markAsRead(id);
    }
}
exports.NotificationsService = NotificationsService;
exports.NotifyService = new NotificationsService();
//# sourceMappingURL=notifications.service.js.map