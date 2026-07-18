import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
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

export class notification extends Model<notificationAttributes, notificationCreationAttributes> implements notificationAttributes {
  notification_id!: number;
  user_id?: number;
  title!: string;
  message!: string;
  notification_type?: string;
  is_read?: number;
  related_id?: number;
  related_type?: string;
  created_at?: Date;

  // notification belongsTo user via user_id
  user!: user;
  getUser!: Sequelize.BelongsToGetAssociationMixin<user>;
  setUser!: Sequelize.BelongsToSetAssociationMixin<user, userId>;
  createUser!: Sequelize.BelongsToCreateAssociationMixin<user>;

  static initModel(sequelize: Sequelize.Sequelize): typeof notification {
    return notification.init({
    notification_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'user',
        key: 'user_id'
      }
    },
    title: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    notification_type: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    is_read: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 0
    },
    related_id: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    related_type: {
      type: DataTypes.STRING(50),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'notification',
    timestamps: true,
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
        name: "user_id",
        using: "BTREE",
        fields: [
          { name: "user_id" },
        ]
      },
    ]
  });
  }
}
