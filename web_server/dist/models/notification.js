"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notification = void 0;
const sequelize_1 = require("sequelize");
class notification extends sequelize_1.Model {
    notification_id;
    user_id;
    title;
    message;
    notification_type;
    is_read;
    related_id;
    related_type;
    created_at;
    // notification belongsTo user via user_id
    user;
    getUser;
    setUser;
    createUser;
    static initModel(sequelize) {
        return notification.init({
            notification_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            user_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'user',
                    key: 'user_id'
                }
            },
            title: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false
            },
            message: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: false
            },
            notification_type: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true
            },
            is_read: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 0
            },
            related_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true
            },
            related_type: {
                type: sequelize_1.DataTypes.STRING(50),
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
exports.notification = notification;
//# sourceMappingURL=notification.js.map