"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.department = void 0;
const sequelize_1 = require("sequelize");
class department extends sequelize_1.Model {
    department_id;
    department_name;
    manager_id;
    location;
    description;
    is_active;
    created_at;
    updated_at;
    // department hasMany employee via department_id
    employees;
    getEmployees;
    setEmployees;
    addEmployee;
    addEmployees;
    createEmployee;
    removeEmployee;
    removeEmployees;
    hasEmployee;
    hasEmployees;
    countEmployees;
    // department hasMany leave_approver via department_id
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
    // department hasMany position via department_id
    positions;
    getPositions;
    setPositions;
    addPosition;
    addPositions;
    createPosition;
    removePosition;
    removePositions;
    hasPosition;
    hasPositions;
    countPositions;
    // department belongsTo employee via manager_id
    manager;
    getManager;
    setManager;
    createManager;
    static initModel(sequelize) {
        return department.init({
            department_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            department_name: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false
            },
            manager_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'employee',
                    key: 'employee_id'
                }
            },
            location: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: true,
                field: 'location'
            },
            description: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            is_active: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 1
            }
        }, {
            sequelize,
            tableName: 'department',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "department_id" },
                    ]
                },
                {
                    name: "manager_id",
                    using: "BTREE",
                    fields: [
                        { name: "manager_id" },
                    ]
                },
            ]
        });
    }
}
exports.department = department;
//# sourceMappingURL=department.js.map