"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notifications = void 0;
const sequelize_1 = require("sequelize");
class notifications extends sequelize_1.Model {
    notification_id;
    recipient_id;
    type;
    message;
    data;
    is_read;
    created_at;
    // notifications belongsTo employee via recipient_id
    recipient;
    getRecipient;
    setRecipient;
    createRecipient;
    static initModel(sequelize) {
        return notifications.init({
            notification_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            recipient_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'employee',
                    key: 'employee_id'
                }
            },
            type: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: false
            },
            message: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: false
            },
            data: {
                type: sequelize_1.DataTypes.JSON,
                allowNull: true
            },
            is_read: {
                type: sequelize_1.DataTypes.BOOLEAN,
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
exports.notifications = notifications;
//# sourceMappingURL=notifications.js.map