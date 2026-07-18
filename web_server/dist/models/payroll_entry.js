"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.payroll_entry = void 0;
const sequelize_1 = require("sequelize");
class payroll_entry extends sequelize_1.Model {
    entry_id;
    period_id;
    employee_id;
    total_earnings;
    total_deductions;
    net_pay;
    payment_method;
    status;
    notes;
    created_at;
    updated_at;
    // payroll_entry belongsTo employee via employee_id
    employee;
    getEmployee;
    setEmployee;
    createEmployee;
    // payroll_entry hasMany payroll_entry_detail via entry_id
    payroll_entry_details;
    getPayroll_entry_details;
    setPayroll_entry_details;
    addPayroll_entry_detail;
    addPayroll_entry_details;
    createPayroll_entry_detail;
    removePayroll_entry_detail;
    removePayroll_entry_details;
    hasPayroll_entry_detail;
    hasPayroll_entry_details;
    countPayroll_entry_details;
    // payroll_entry belongsTo payroll_period via period_id
    period;
    getPeriod;
    setPeriod;
    createPeriod;
    static initModel(sequelize) {
        return payroll_entry.init({
            entry_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            period_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'payroll_period',
                    key: 'period_id'
                }
            },
            employee_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'employee',
                    key: 'employee_id'
                }
            },
            total_earnings: {
                type: sequelize_1.DataTypes.DECIMAL(12, 2),
                allowNull: false
            },
            total_deductions: {
                type: sequelize_1.DataTypes.DECIMAL(12, 2),
                allowNull: false
            },
            net_pay: {
                type: sequelize_1.DataTypes.DECIMAL(12, 2),
                allowNull: false
            },
            payment_method: {
                type: sequelize_1.DataTypes.ENUM('Bank Transfer', 'Cash', 'Cheque'),
                allowNull: true
            },
            status: {
                type: sequelize_1.DataTypes.ENUM('Pending', 'Paid', 'Cancelled'),
                allowNull: true,
                defaultValue: "Pending"
            },
            notes: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            }
        }, {
            sequelize,
            tableName: 'payroll_entry',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "entry_id" },
                    ]
                },
                {
                    name: "period_id",
                    using: "BTREE",
                    fields: [
                        { name: "period_id" },
                    ]
                },
                {
                    name: "employee_id",
                    using: "BTREE",
                    fields: [
                        { name: "employee_id" },
                    ]
                },
            ]
        });
    }
}
exports.payroll_entry = payroll_entry;
//# sourceMappingURL=payroll_entry.js.map