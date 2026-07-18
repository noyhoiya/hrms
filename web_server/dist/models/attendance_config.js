"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.attendance_config = void 0;
const sequelize_1 = require("sequelize");
class attendance_config extends sequelize_1.Model {
    con_id;
    con_name;
    con_office_latitude;
    con_office_longitude;
    con_ip_address;
    employee_id;
    company_id;
    created_at;
    updated_at;
    // attendance_config belongsTo employee via employee_id
    employee;
    getEmployee;
    setEmployee;
    createEmployee;
    static initModel(sequelize) {
        return attendance_config.init({
            con_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            con_name: {
                type: sequelize_1.DataTypes.STRING(45),
                allowNull: false
            },
            con_office_latitude: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: false
            },
            con_office_longitude: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: false
            },
            con_ip_address: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false
            },
            employee_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'employee',
                    key: 'employee_id'
                }
            },
            company_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'company',
                    key: 'company_id'
                }
            }
        }, {
            sequelize,
            tableName: 'attendance_config',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "con_id" },
                    ]
                },
                {
                    name: "attendance_config_ibfk_1_idx",
                    using: "BTREE",
                    fields: [
                        { name: "employee_id" },
                    ]
                },
                {
                    name: "attendance_config_company",
                    using: "BTREE",
                    fields: [
                        { name: "company_id" },
                    ]
                },
            ]
        });
    }
}
exports.attendance_config = attendance_config;
//# sourceMappingURL=attendance_config.js.map