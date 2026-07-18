import { notifications, notificationsCreationAttributes } from '../models/notifications';
export declare class NotificationsRepository {
    create(data: notificationsCreationAttributes): Promise<notifications>;
    findAll(searchText?: string, limit?: number, page?: number, year?: number, recipientId?: number, companyId?: number, getAllData?: boolean): Promise<{
        data: object[];
        total: any;
        currentPage: number | null;
        totalPages: number | null;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    }>;
    find_New_coming(recipientId: number, companyId?: number): Promise<object[] | null>;
    find_Read(recipientId: number, companyId?: number): Promise<object[] | null>;
    findById(id: number): Promise<notifications | null>;
    update(id: number, data: Partial<notificationsCreationAttributes>): Promise<notifications | null>;
    markAsRead(id: number): Promise<notifications | null>;
}
export declare const notificationRepo: NotificationsRepository;
//# sourceMappingURL=notifications.repo.d.ts.map