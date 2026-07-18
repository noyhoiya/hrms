"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.employee_salary = void 0;
const sequelize_1 = require("sequelize");
class employee_salary extends sequelize_1.Model {
    salary_id;
    employee_id;
    structure_id;
    basic_salary;
    effective_date;
    end_date;
    bank_name;
    bank_account;
    account_holder_name;
    tax_id;
    created_at;
    updated_at;
    // employee_salary belongsTo employee via employee_id
    employee;
    getEmployee;
    setEmployee;
    createEmployee;
    // employee_salary belongsTo salary_structure via structure_id
    structure;
    getStructure;
    setStructure;
    createStructure;
    static initModel(sequelize) {
        return employee_salary.init({
            salary_id: {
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
            structure_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'salary_structure',
                    key: 'structure_id'
                }
            },
            basic_salary: {
                type: sequelize_1.DataTypes.DECIMAL(12, 2),
                allowNull: false
            },
            effective_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            end_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: true
            },
            bank_name: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: true
            },
            bank_account: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true
            },
            account_holder_name: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: true
            },
            tax_id: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true
            }
        }, {
            sequelize,
            tableName: 'employee_salary',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "salary_id" },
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
                    name: "structure_id",
                    using: "BTREE",
                    fields: [
                        { name: "structure_id" },
                    ]
                },
            ]
        });
    }
}
exports.employee_salary = employee_salary;
//# sourceMappingURL=employee_salary.js.map