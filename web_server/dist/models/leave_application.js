"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leave_application = void 0;
const sequelize_1 = require("sequelize");
class leave_application extends sequelize_1.Model {
    application_id;
    employee_id;
    leave_type_id;
    start_date;
    end_date;
    days_count;
    reason;
    status;
    approved_by;
    approved_at;
    rejection_reason;
    emergency_contact;
    created_at;
    updated_at;
    first_day_period;
    last_day_period;
    attachment;
    replacement_person_id;
    // leave_application belongsTo employee via replacement_person_id
    replacement_person;
    getReplacement_person;
    setReplacement_person;
    createReplacement_person;
    // leave_application belongsTo employee via employee_id
    employee;
    getEmployee;
    setEmployee;
    createEmployee;
    // leave_application belongsTo employee via approved_by
    approved_by_employee;
    getApproved_by_employee;
    setApproved_by_employee;
    createApproved_by_employee;
    // leave_application hasMany leave_application_approver via application_id
    leave_application_approvers;
    getLeave_application_approvers;
    setLeave_application_approvers;
    addLeave_application_approver;
    addLeave_application_approvers;
    createLeave_application_approver;
    removeLeave_application_approver;
    removeLeave_application_approvers;
    hasLeave_application_approver;
    hasLeave_application_approvers;
    countLeave_application_approvers;
    // leave_application belongsTo leave_type via leave_type_id
    leave_type;
    getLeave_type;
    setLeave_type;
    createLeave_type;
    static initModel(sequelize) {
        return leave_application.init({
            application_id: {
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
                }
            },
            leave_type_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'leave_type',
                    key: 'leave_type_id'
                }
            },
            start_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            end_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            days_count: {
                type: sequelize_1.DataTypes.DECIMAL(5, 1),
                allowNull: false,
                defaultValue: 0.0,
                comment: "Automatically calculated based on periods and dates"
            },
            reason: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: false
            },
            status: {
                type: sequelize_1.DataTypes.ENUM('Pending', 'Approved', 'Rejected', 'Cancelled'),
                allowNull: true,
                defaultValue: "Pending"
            },
            approved_by: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'employee',
                    key: 'employee_id'
                }
            },
            approved_at: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true
            },
            rejection_reason: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            emergency_contact: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: true
            },
            first_day_period: {
                type: sequelize_1.DataTypes.ENUM('full-day', 'morning', 'afternoon'),
                allowNull: false,
                defaultValue: "full-day",
                comment: "full-day: 08:00-17:00, morning: 08:00-12:00, afternoon: 13:00-17:00"
            },
            last_day_period: {
                type: sequelize_1.DataTypes.ENUM('full-day', 'morning', 'afternoon'),
                allowNull: false,
                defaultValue: "full-day",
                comment: "full-day: 08:00-17:00, morning: 08:00-12:00, afternoon: 13:00-17:00"
            },
            attachment: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true,
                comment: "Path to attached file"
            },
            replacement_person_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'employee',
                    key: 'employee_id'
                }
            }
        }, {
            sequelize,
            tableName: 'leave_application',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "application_id" },
                    ]
                },
                {
                    name: "employee_id",
                    using: "BTREE",
                    fields: [
                        { name: "employee_id" },
                    ]
                },
                {
                    name: "leave_type_id",
                    using: "BTREE",
                    fields: [
                        { name: "leave_type_id" },
                    ]
                },
                {
                    name: "approved_by",
                    using: "BTREE",
                    fields: [
                        { name: "approved_by" },
                    ]
                },
                {
                    name: "fk_leave_application_replacement",
                    using: "BTREE",
                    fields: [
                        { name: "replacement_person_id" },
                    ]
                },
            ]
        });
    }
}
exports.leave_application = leave_application;
//# sourceMappingURL=leave_application.js.map