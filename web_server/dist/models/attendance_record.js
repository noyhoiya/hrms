"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.attendance_record = void 0;
const sequelize_1 = require("sequelize");
class attendance_record extends sequelize_1.Model {
    record_id;
    employee_id;
    date;
    clock_in;
    clock_out;
    status;
    total_worked_hours;
    late_minutes;
    early_departure_minutes;
    overtime_hours;
    notes;
    approved_by;
    approved_at;
    created_at;
    updated_at;
    is_deleted;
    // attendance_record hasMany attendance_correction via record_id
    attendance_corrections;
    getAttendance_corrections;
    setAttendance_corrections;
    addAttendance_correction;
    addAttendance_corrections;
    createAttendance_correction;
    removeAttendance_correction;
    removeAttendance_corrections;
    hasAttendance_correction;
    hasAttendance_corrections;
    countAttendance_corrections;
    // attendance_record belongsTo employee via employee_id
    employee;
    getEmployee;
    setEmployee;
    createEmployee;
    // attendance_record belongsTo employee via approved_by
    approved_by_employee;
    getApproved_by_employee;
    setApproved_by_employee;
    createApproved_by_employee;
    static initModel(sequelize) {
        return attendance_record.init({
            record_id: {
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
            date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            clock_in: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true
            },
            clock_out: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true
            },
            status: {
                type: sequelize_1.DataTypes.ENUM('Present', 'Absent', 'Late', 'Half Day', 'On Leave'),
                allowNull: true,
                defaultValue: "Absent"
            },
            total_worked_hours: {
                type: sequelize_1.DataTypes.DECIMAL(5, 2),
                allowNull: true
            },
            late_minutes: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                defaultValue: 0
            },
            early_departure_minutes: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                defaultValue: 0
            },
            overtime_hours: {
                type: sequelize_1.DataTypes.DECIMAL(5, 2),
                allowNull: true,
                defaultValue: 0.00
            },
            notes: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            approved_by: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'employee',
                    key: 'employee_id'
                }
            },
            approved_at: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true
            },
            is_deleted: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 0
            }
        }, {
            sequelize,
            tableName: 'attendance_record',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "record_id" },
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
                    name: "approved_by",
                    using: "BTREE",
                    fields: [
                        { name: "approved_by" },
                    ]
                },
            ]
        });
    }
}
exports.attendance_record = attendance_record;
//# sourceMappingURL=attendance_record.js.map