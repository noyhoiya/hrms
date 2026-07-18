"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leave_approver = void 0;
const sequelize_1 = require("sequelize");
class leave_approver extends sequelize_1.Model {
    approver_id;
    employee_id;
    department_id;
    leave_type_id;
    approver_order;
    is_active;
    created_at;
    updated_at;
    // leave_approver belongsTo department via department_id
    department;
    getDepartment;
    setDepartment;
    createDepartment;
    // leave_approver belongsTo employee via employee_id
    employee;
    getEmployee;
    setEmployee;
    createEmployee;
    // leave_approver hasMany leave_application_approver via approver_id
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
    // leave_approver belongsTo leave_type via leave_type_id
    leave_type;
    getLeave_type;
    setLeave_type;
    createLeave_type;
    static initModel(sequelize) {
        return leave_approver.init({
            approver_id: {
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
            department_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'department',
                    key: 'department_id'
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
            approver_order: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false
            },
            is_active: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 1
            }
        }, {
            sequelize,
            tableName: 'leave_approver',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "approver_id" },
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
                    name: "department_id",
                    using: "BTREE",
                    fields: [
                        { name: "department_id" },
                    ]
                },
                {
                    name: "leave_type_id",
                    using: "BTREE",
                    fields: [
                        { name: "leave_type_id" },
                    ]
                },
            ]
        });
    }
}
exports.leave_approver = leave_approver;
//# sourceMappingURL=leave_approver.js.map