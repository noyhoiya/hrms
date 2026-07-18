"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.employee_leave_balance = void 0;
const sequelize_1 = require("sequelize");
class employee_leave_balance extends sequelize_1.Model {
    balance_id;
    employee_id;
    leave_type_id;
    total_days;
    used_days;
    remaining_days;
    year;
    created_at;
    updated_at;
    // employee_leave_balance belongsTo employee via employee_id
    employee;
    getEmployee;
    setEmployee;
    createEmployee;
    // employee_leave_balance belongsTo leave_type via leave_type_id
    leave_type;
    getLeave_type;
    setLeave_type;
    createLeave_type;
    static initModel(sequelize) {
        return employee_leave_balance.init({
            balance_id: {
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
            total_days: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false
            },
            used_days: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                defaultValue: 0
            },
            remaining_days: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true
            },
            year: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false
            }
        }, {
            sequelize,
            tableName: 'employee_leave_balance',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "balance_id" },
                    ]
                },
                {
                    name: "employee_id",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "employee_id" },
                        { name: "leave_type_id" },
                        { name: "year" },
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
exports.employee_leave_balance = employee_leave_balance;
//# sourceMappingURL=employee_leave_balance.js.map