"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.payroll_period = void 0;
const sequelize_1 = require("sequelize");
class payroll_period extends sequelize_1.Model {
    period_id;
    period_name;
    start_date;
    end_date;
    payment_date;
    status;
    created_at;
    updated_at;
    // payroll_period hasMany payroll_entry via period_id
    payroll_entries;
    getPayroll_entries;
    setPayroll_entries;
    addPayroll_entry;
    addPayroll_entries;
    createPayroll_entry;
    removePayroll_entry;
    removePayroll_entries;
    hasPayroll_entry;
    hasPayroll_entries;
    countPayroll_entries;
    static initModel(sequelize) {
        return payroll_period.init({
            period_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            period_name: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false
            },
            start_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            end_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            payment_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            status: {
                type: sequelize_1.DataTypes.ENUM('Draft', 'Processing', 'Completed', 'Cancelled'),
                allowNull: true,
                defaultValue: "Draft"
            }
        }, {
            sequelize,
            tableName: 'payroll_period',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "period_id" },
                    ]
                },
            ]
        });
    }
}
exports.payroll_period = payroll_period;
//# sourceMappingURL=payroll_period.js.map