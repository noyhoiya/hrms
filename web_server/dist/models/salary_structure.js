"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.salary_structure = void 0;
const sequelize_1 = require("sequelize");
class salary_structure extends sequelize_1.Model {
    structure_id;
    structure_name;
    description;
    is_active;
    created_at;
    updated_at;
    // salary_structure hasMany employee_salary via structure_id
    employee_salaries;
    getEmployee_salaries;
    setEmployee_salaries;
    addEmployee_salary;
    addEmployee_salaries;
    createEmployee_salary;
    removeEmployee_salary;
    removeEmployee_salaries;
    hasEmployee_salary;
    hasEmployee_salaries;
    countEmployee_salaries;
    // salary_structure hasMany salary_structure_detail via structure_id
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
        return salary_structure.init({
            structure_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            structure_name: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false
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
            tableName: 'salary_structure',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "structure_id" },
                    ]
                },
            ]
        });
    }
}
exports.salary_structure = salary_structure;
//# sourceMappingURL=salary_structure.js.map