import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { user, userId } from './user';
export interface notificationAttributes {
    notification_id: number;
    user_id?: number;
    title: string;
    message: string;
    notification_type?: string;
    is_read?: number;
    related_id?: number;
    related_type?: string;
    created_at?: Date;
}
export type notificationPk = "notification_id";
export type notificationId = notification[notificationPk];
export type notificationOptionalAttributes = "notification_id" | "user_id" | "notification_type" | "is_read" | "related_id" | "related_type" | "created_at";
export type notificationCreationAttributes = Optional<notificationAttributes, notificationOptionalAttributes>;
export declare class notification extends Model<notificationAttributes, notificationCreationAttributes> implements notificationAttributes {
    notification_id: number;
    user_id?: number;
    title: string;
    message: string;
    notification_type?: string;
    is_read?: number;
    related_id?: number;
    related_type?: string;
    created_at?: Date;
    user: user;
    getUser: Sequelize.BelongsToGetAssociationMixin<user>;
    setUser: Sequelize.BelongsToSetAssociationMixin<user, userId>;
    createUser: Sequelize.BelongsToCreateAssociationMixin<user>;
    static initModel(sequelize: Sequelize.Sequelize): typeof notification;
}
//# sourceMappingURL=notification.d.ts.map