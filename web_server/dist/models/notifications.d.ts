import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
export interface notificationsAttributes {
    notification_id: number;
    recipient_id: number;
    type: string;
    message: string;
    data?: object;
    is_read?: number;
    created_at?: Date;
}
export type notificationsPk = "notification_id";
export type notificationsId = notifications[notificationsPk];
export type notificationsOptionalAttributes = "notification_id" | "data" | "is_read" | "created_at";
export type notificationsCreationAttributes = Optional<notificationsAttributes, notificationsOptionalAttributes>;
export declare class notifications extends Model<notificationsAttributes, notificationsCreationAttributes> implements notificationsAttributes {
    notification_id: number;
    recipient_id: number;
    type: string;
    message: string;
    data?: object;
    is_read?: number;
    created_at?: Date;
    recipient: employee;
    getRecipient: Sequelize.BelongsToGetAssociationMixin<employee>;
    setRecipient: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
    createRecipient: Sequelize.BelongsToCreateAssociationMixin<employee>;
    static initModel(sequelize: Sequelize.Sequelize): typeof notifications;
}
//# sourceMappingURL=notifications.d.ts.map