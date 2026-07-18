"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.work_schedule = void 0;
const sequelize_1 = require("sequelize");
class work_schedule extends sequelize_1.Model {
    schedule_id;
    schedule_name;
    start_time;
    end_time;
    is_flexible;
    has_break;
    break_duration_minutes;
    working_days;
    created_at;
    updated_at;
    // work_schedule hasMany employee_schedule via schedule_id
    employee_schedules;
    getEmployee_schedules;
    setEmployee_schedules;
    addEmployee_schedule;
    addEmployee_schedules;
    createEmployee_schedule;
    removeEmployee_schedule;
    removeEmployee_schedules;
    hasEmployee_schedule;
    hasEmployee_schedules;
    countEmployee_schedules;
    static initModel(sequelize) {
        return work_schedule.init({
            schedule_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            schedule_name: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false
            },
            start_time: {
                type: sequelize_1.DataTypes.TIME,
                allowNull: false
            },
            end_time: {
                type: sequelize_1.DataTypes.TIME,
                allowNull: false
            },
            is_flexible: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 0
            },
            has_break: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 1
            },
            break_duration_minutes: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                defaultValue: 60
            },
            working_days: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: false,
                defaultValue: "1,2,3,4,5"
            }
        }, {
            sequelize,
            tableName: 'work_schedule',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "schedule_id" },
                    ]
                },
            ]
        });
    }
}
exports.work_schedule = work_schedule;
//# sourceMappingURL=work_schedule.js.map