import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
import type { notification, notificationId } from './notification';
import type { refresh_token, refresh_tokenId } from './refresh_token';
import type { role, roleId } from './role';

export interface userAttributes {
  user_id: number;
  employee_id?: number;
  username: string;
  password_hash: string;
  email: string;
  role_id: number;
  last_login?: Date;
  is_active?: number;
  reset_token?: string;
  reset_token_expires?: Date;
  created_at?: Date;
  updated_at?: Date;
}

export type userPk = "user_id";
export type userId = user[userPk];
export type userOptionalAttributes = "user_id" | "employee_id" | "last_login" | "is_active" | "reset_token" | "reset_token_expires" | "created_at" | "updated_at";
export type userCreationAttributes = Optional<userAttributes, userOptionalAttributes>;

export class user extends Model<userAttributes, userCreationAttributes> implements userAttributes {
  user_id!: number;
  employee_id?: number;
  username!: string;
  password_hash!: string;
  email!: string;
  role_id!: number;
  last_login?: Date;
  is_active?: number;
  reset_token?: string;
  reset_token_expires?: Date;
  created_at?: Date;
  updated_at?: Date;

  // user belongsTo employee via employee_id
  employee!: employee;
  getEmployee!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setEmployee!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createEmployee!: Sequelize.BelongsToCreateAssociationMixin<employee>;
  // user belongsTo role via role_id
  role!: role;
  getRole!: Sequelize.BelongsToGetAssociationMixin<role>;
  setRole!: Sequelize.BelongsToSetAssociationMixin<role, roleId>;
  createRole!: Sequelize.BelongsToCreateAssociationMixin<role>;
  // user hasMany notification via user_id
  notifications!: notification[];
  getNotifications!: Sequelize.HasManyGetAssociationsMixin<notification>;
  setNotifications!: Sequelize.HasManySetAssociationsMixin<notification, notificationId>;
  addNotification!: Sequelize.HasManyAddAssociationMixin<notification, notificationId>;
  addNotifications!: Sequelize.HasManyAddAssociationsMixin<notification, notificationId>;
  createNotification!: Sequelize.HasManyCreateAssociationMixin<notification>;
  removeNotification!: Sequelize.HasManyRemoveAssociationMixin<notification, notificationId>;
  removeNotifications!: Sequelize.HasManyRemoveAssociationsMixin<notification, notificationId>;
  hasNotification!: Sequelize.HasManyHasAssociationMixin<notification, notificationId>;
  hasNotifications!: Sequelize.HasManyHasAssociationsMixin<notification, notificationId>;
  countNotifications!: Sequelize.HasManyCountAssociationsMixin;
  // user hasMany refresh_token via user_id
  refresh_tokens!: refresh_token[];
  getRefresh_tokens!: Sequelize.HasManyGetAssociationsMixin<refresh_token>;
  setRefresh_tokens!: Sequelize.HasManySetAssociationsMixin<refresh_token, refresh_tokenId>;
  addRefresh_token!: Sequelize.HasManyAddAssociationMixin<refresh_token, refresh_tokenId>;
  addRefresh_tokens!: Sequelize.HasManyAddAssociationsMixin<refresh_token, refresh_tokenId>;
  createRefresh_token!: Sequelize.HasManyCreateAssociationMixin<refresh_token>;
  removeRefresh_token!: Sequelize.HasManyRemoveAssociationMixin<refresh_token, refresh_tokenId>;
  removeRefresh_tokens!: Sequelize.HasManyRemoveAssociationsMixin<refresh_token, refresh_tokenId>;
  hasRefresh_token!: Sequelize.HasManyHasAssociationMixin<refresh_token, refresh_tokenId>;
  hasRefresh_tokens!: Sequelize.HasManyHasAssociationsMixin<refresh_token, refresh_tokenId>;
  countRefresh_tokens!: Sequelize.HasManyCountAssociationsMixin;

  static initModel(sequelize: Sequelize.Sequelize): typeof user {
    return user.init({
    user_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    employee_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'employee',
        key: 'employee_id'
      },
      unique: "users_employees_FK"
    },
    username: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: "username"
    },
    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: "email"
    },
    role_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'role',
        key: 'role_id'
      }
    },
    last_login: {
      type: DataTypes.DATE,
      allowNull: true
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 1
    },
    reset_token: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    reset_token_expires: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'user',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "user_id" },
        ]
      },
      {
        name: "username",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "username" },
        ]
      },
      {
        name: "email",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "employee_id",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "employee_id" },
        ]
      },
      {
        name: "users_roles_FK",
        using: "BTREE",
        fields: [
          { name: "role_id" },
        ]
      },
    ]
  });
  }
}
