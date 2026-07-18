"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.company = void 0;
const sequelize_1 = require("sequelize");
class company extends sequelize_1.Model {
    company_id;
    company_name;
    company_address;
    company_email;
    company_phone;
    company_logo_path;
    created_at;
    updated_at;
    // company hasMany employee via company_id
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
        return company.init({
            company_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            company_name: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false
            },
            company_address: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            company_email: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: true
            },
            company_phone: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true
            },
            company_logo_path: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true,
                comment: "Path to the company logo image file (e.g., \/uploads\/logos\/company1.png)"
            }
        }, {
            sequelize,
            tableName: 'company',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "company_id" },
                    ]
                },
            ]
        });
    }
}
exports.company = company;
//# sourceMappingURL=company.js.map