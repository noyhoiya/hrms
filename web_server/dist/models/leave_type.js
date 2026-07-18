"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leave_type = void 0;
const sequelize_1 = require("sequelize");
class leave_type extends sequelize_1.Model {
    leave_type_id;
    leave_type_name;
    description;
    is_paid;
    requires_approval;
    max_days_per_year;
    carry_forward_days;
    carry_forward_expiry_months;
    gender_restriction;
    created_at;
    updated_at;
    // leave_type hasMany employee_leave_balance via leave_type_id
    employee_leave_balances;
    getEmployee_leave_balances;
    setEmployee_leave_balances;
    addEmployee_leave_balance;
    addEmployee_leave_balances;
    createEmployee_leave_balance;
    removeEmployee_leave_balance;
    removeEmployee_leave_balances;
    hasEmployee_leave_balance;
    hasEmployee_leave_balances;
    countEmployee_leave_balances;
    // leave_type hasMany leave_application via leave_type_id
    leave_applications;
    getLeave_applications;
    setLeave_applications;
    addLeave_application;
    addLeave_applications;
    createLeave_application;
    removeLeave_application;
    removeLeave_applications;
    hasLeave_application;
    hasLeave_applications;
    countLeave_applications;
    // leave_type hasMany leave_approver via leave_type_id
    leave_approvers;
    getLeave_approvers;
    setLeave_approvers;
    addLeave_approver;
    addLeave_approvers;
    createLeave_approver;
    removeLeave_approver;
    removeLeave_approvers;
    hasLeave_approver;
    hasLeave_approvers;
    countLeave_approvers;
    static initModel(sequelize) {
        return leave_type.init({
            leave_type_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            leave_type_name: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false
            },
            description: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            is_paid: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 1
            },
            requires_approval: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 1
            },
            max_days_per_year: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true
            },
            carry_forward_days: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                defaultValue: 0
            },
            carry_forward_expiry_months: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                defaultValue: 12
            },
            gender_restriction: {
                type: sequelize_1.DataTypes.ENUM('None', 'Male', 'Female'),
                allowNull: true,
                defaultValue: "None"
            }
        }, {
            sequelize,
            tableName: 'leave_type',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "leave_type_id" },
                    ]
                },
            ]
        });
    }
}
exports.leave_type = leave_type;
//# sourceMappingURL=leave_type.js.map