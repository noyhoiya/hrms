"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.user = void 0;
const sequelize_1 = require("sequelize");
class user extends sequelize_1.Model {
    user_id;
    employee_id;
    username;
    password_hash;
    email;
    role_id;
    last_login;
    is_active;
    reset_token;
    reset_token_expires;
    created_at;
    updated_at;
    // user belongsTo employee via employee_id
    employee;
    getEmployee;
    setEmployee;
    createEmployee;
    // user belongsTo role via role_id
    role;
    getRole;
    setRole;
    createRole;
    // user hasMany notification via user_id
    notifications;
    getNotifications;
    setNotifications;
    addNotification;
    addNotifications;
    createNotification;
    removeNotification;
    removeNotifications;
    hasNotification;
    hasNotifications;
    countNotifications;
    // user hasMany refresh_token via user_id
    refresh_tokens;
    getRefresh_tokens;
    setRefresh_tokens;
    addRefresh_token;
    addRefresh_tokens;
    createRefresh_token;
    removeRefresh_token;
    removeRefresh_tokens;
    hasRefresh_token;
    hasRefresh_tokens;
    countRefresh_tokens;
    static initModel(sequelize) {
        return user.init({
            user_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            employee_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'employee',
                    key: 'employee_id'
                },
                unique: "users_employees_FK"
            },
            username: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: false,
                unique: "username"
            },
            password_hash: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: false
            },
            email: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false,
                unique: "email"
            },
            role_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'role',
                    key: 'role_id'
                }
            },
            last_login: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true
            },
            is_active: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 1
            },
            reset_token: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true
            },
            reset_token_expires: {
                type: sequelize_1.DataTypes.DATE,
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
exports.user = user;
//# sourceMappingURL=user.js.map