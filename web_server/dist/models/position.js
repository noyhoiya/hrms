"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.position = void 0;
const sequelize_1 = require("sequelize");
class position extends sequelize_1.Model {
    position_id;
    position_title;
    department_id;
    job_description;
    minimum_salary;
    maximum_salary;
    is_management;
    created_at;
    updated_at;
    is_active;
    // position belongsTo department via department_id
    department;
    getDepartment;
    setDepartment;
    createDepartment;
    // position hasMany employee via position_id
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
    static initModel(sequelize) {
        return position.init({
            position_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            position_title: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false
            },
            department_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'department',
                    key: 'department_id'
                }
            },
            job_description: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            minimum_salary: {
                type: sequelize_1.DataTypes.DECIMAL(12, 2),
                allowNull: true
            },
            maximum_salary: {
                type: sequelize_1.DataTypes.DECIMAL(12, 2),
                allowNull: true
            },
            is_management: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 0
            },
            is_active: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 1
            }
        }, {
            sequelize,
            tableName: 'position',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "position_id" },
                    ]
                },
                {
                    name: "department_id",
                    using: "BTREE",
                    fields: [
                        { name: "department_id" },
                    ]
                },
            ]
        });
    }
}
exports.position = position;
//# sourceMappingURL=position.js.map