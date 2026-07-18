import { notificationsCreationAttributes } from '../models/notifications';
import { PaginationQuery } from 'interfaces/pagination';
export declare class NotificationsService {
    create(data: notificationsCreationAttributes): Promise<import("../models/notifications").notifications>;
    findAll(Options?: PaginationQuery): Promise<{
        data: object[];
        total: any;
        currentPage: number | null;
        totalPages: number | null;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    }>;
    findById(id: number): Promise<import("../models/notifications").notifications | null>;
    find_Notification_Read(id: number, compId: number): Promise<object[] | null>;
    find_Notification_New(id: number, compId: number): Promise<object[] | null>;
    update_notification(id: number, data: Partial<notificationsCreationAttributes>): Promise<import("../models/notifications").notifications | null>;
    markAsRead(id: number): Promise<import("../models/notifications").notifications | null>;
}
export declare const NotifyService: NotificationsService;
//# sourceMappingURL=notifications.service.d.ts.map