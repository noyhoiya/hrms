"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.salary_component = void 0;
const sequelize_1 = require("sequelize");
class salary_component extends sequelize_1.Model {
    component_id;
    component_name;
    component_type;
    description;
    is_system_defined;
    created_at;
    updated_at;
    // salary_component hasMany payroll_entry_detail via component_id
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
    // salary_component hasMany salary_structure_detail via component_id
    salary_structure_details;
    getSalary_structure_details;
    setSalary_structure_details;
    addSalary_structure_detail;
    addSalary_structure_details;
    createSalary_structure_detail;
    removeSalary_structure_detail;
    removeSalary_structure_details;
    hasSalary_structure_detail;
    hasSalary_structure_details;
    countSalary_structure_details;
    static initModel(sequelize) {
        return salary_component.init({
            component_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            component_name: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false
            },
            component_type: {
                type: sequelize_1.DataTypes.ENUM('Earning', 'Deduction'),
                allowNull: false
            },
            description: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            is_system_defined: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 0
            }
        }, {
            sequelize,
            tableName: 'salary_component',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "component_id" },
                    ]
                },
            ]
        });
    }
}
exports.salary_component = salary_component;
//# sourceMappingURL=salary_component.js.map