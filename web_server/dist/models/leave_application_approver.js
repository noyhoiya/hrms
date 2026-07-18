"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leave_application_approver = void 0;
const sequelize_1 = require("sequelize");
class leave_application_approver extends sequelize_1.Model {
    id;
    application_id;
    approver_id;
    approver_order;
    status;
    action_at;
    rejection_reason;
    created_at;
    updated_at;
    // leave_application_approver belongsTo leave_application via application_id
    application;
    getApplication;
    setApplication;
    createApplication;
    // leave_application_approver belongsTo leave_approver via approver_id
    approver;
    getApprover;
    setApprover;
    createApprover;
    static initModel(sequelize) {
        return leave_application_approver.init({
            id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            application_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'leave_application',
                    key: 'application_id'
                }
            },
            approver_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'leave_approver',
                    key: 'approver_id'
                }
            },
            approver_order: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false
            },
            status: {
                type: sequelize_1.DataTypes.ENUM('Pending', 'Approved', 'Rejected'),
                allowNull: true,
                defaultValue: "Pending"
            },
            action_at: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true
            },
            rejection_reason: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            }
        }, {
            sequelize,
            tableName: 'leave_application_approver',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "id" },
                    ]
                },
                {
                    name: "application_id",
                    using: "BTREE",
                    fields: [
                        { name: "application_id" },
                    ]
                },
                {
                    name: "approver_id",
                    using: "BTREE",
                    fields: [
                        { name: "approver_id" },
                    ]
                },
            ]
        });
    }
}
exports.leave_application_approver = leave_application_approver;
//# sourceMappingURL=leave_application_approver.js.map