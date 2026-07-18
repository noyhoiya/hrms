import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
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

export class notifications extends Model<notificationsAttributes, notificationsCreationAttributes> implements notificationsAttributes {
  notification_id!: number;
  recipient_id!: number;
  type!: string;
  message!: string;
  data?: object;
  is_read?: number;
  created_at?: Date;

  // notifications belongsTo employee via recipient_id
  recipient!: employee;
  getRecipient!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setRecipient!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createRecipient!: Sequelize.BelongsToCreateAssociationMixin<employee>;

  static initModel(sequelize: Sequelize.Sequelize): typeof notifications {
    return notifications.init({
    notification_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    recipient_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'employee',
        key: 'employee_id'
      }
    },
    type: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    data: {
      type: DataTypes.JSON,
      allowNull: true
    },
    is_read: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 0
    }
  }, {
    sequelize,
    tableName: 'notifications',
    timestamps: true,
    freezeTableName: true,
    underscored: true,
    createdAt: 'created_at',
    updatedAt: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "notification_id" },
        ]
      },
      {
        name: "recipient_id",
        using: "BTREE",
        fields: [
          { name: "recipient_id" },
        ]
      },
    ]
  });
  }
}
