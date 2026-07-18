import { notificationsCreationAttributes } from '../models/notifications';
import { notificationRepo } from '../repositories/notifications.repo';
import { PaginationQuery } from 'interfaces/pagination';
import { logger } from '../utils/logger';

export class NotificationsService {
    async create(data: notificationsCreationAttributes) {
        return await notificationRepo.create(data);
    }

    async findAll(Options?: PaginationQuery) {
        const page = Options?.page || 1;
        const limit = Options?.limit || 10;
        const searchText = Options?.search || '';
        const year = Options?.year || 0;
        const recipientId = Options?.employeeId;
        const companyId = Options?.companyId;
        const getAllData = Options?.getAllData;

        const Notifications = await notificationRepo.findAll(searchText, limit, page, year, recipientId, companyId, getAllData);
        if (!Notifications) {
            logger.error('Notification not found');
        }
        return Notifications;
    }
    async findById(id: number) {
        return await notificationRepo.findById(id);
    }
    async find_Notification_Read(id: number, compId: number) {
        return await notificationRepo.find_Read(id, compId);
    }
    async find_Notification_New(id: number, compId: number) {
        return await notificationRepo.find_New_coming(id, compId);
    }
    async update_notification(id: number, data: Partial<notificationsCreationAttributes>) {
        return await notificationRepo.update(id, data);
    }
    async markAsRead(id: number) {
        return await notificationRepo.markAsRead(id);
    }
}

export const NotifyService = new NotificationsService();