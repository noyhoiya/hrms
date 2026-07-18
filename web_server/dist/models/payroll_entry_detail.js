"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.payroll_entry_detail = void 0;
const sequelize_1 = require("sequelize");
class payroll_entry_detail extends sequelize_1.Model {
    detail_id;
    entry_id;
    component_id;
    amount;
    created_at;
    // payroll_entry_detail belongsTo payroll_entry via entry_id
    entry;
    getEntry;
    setEntry;
    createEntry;
    // payroll_entry_detail belongsTo salary_component via component_id
    component;
    getComponent;
    setComponent;
    createComponent;
    static initModel(sequelize) {
        return payroll_entry_detail.init({
            detail_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            entry_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'payroll_entry',
                    key: 'entry_id'
                }
            },
            component_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'salary_component',
                    key: 'component_id'
                }
            },
            amount: {
                type: sequelize_1.DataTypes.DECIMAL(12, 2),
                allowNull: false
            }
        }, {
            sequelize,
            tableName: 'payroll_entry_detail',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "detail_id" },
                    ]
                },
                {
                    name: "entry_id",
                    using: "BTREE",
                    fields: [
                        { name: "entry_id" },
                    ]
                },
                {
                    name: "component_id",
                    using: "BTREE",
                    fields: [
                        { name: "component_id" },
                    ]
                },
            ]
        });
    }
}
exports.payroll_entry_detail = payroll_entry_detail;
//# sourceMappingURL=payroll_entry_detail.js.map