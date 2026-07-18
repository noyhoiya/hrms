"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.employee_schedule = void 0;
const sequelize_1 = require("sequelize");
class employee_schedule extends sequelize_1.Model {
    employee_schedule_id;
    employee_id;
    schedule_id;
    effective_date;
    end_date;
    created_at;
    updated_at;
    // employee_schedule belongsTo employee via employee_id
    employee;
    getEmployee;
    setEmployee;
    createEmployee;
    // employee_schedule belongsTo work_schedule via schedule_id
    schedule;
    getSchedule;
    setSchedule;
    createSchedule;
    static initModel(sequelize) {
        return employee_schedule.init({
            employee_schedule_id: {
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
            schedule_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'work_schedule',
                    key: 'schedule_id'
                }
            },
            effective_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            end_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: true
            }
        }, {
            sequelize,
            tableName: 'employee_schedule',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "employee_schedule_id" },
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
                    name: "schedule_id",
                    using: "BTREE",
                    fields: [
                        { name: "schedule_id" },
                    ]
                },
            ]
        });
    }
}
exports.employee_schedule = employee_schedule;
//# sourceMappingURL=employee_schedule.js.map