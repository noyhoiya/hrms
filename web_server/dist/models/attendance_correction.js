"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.attendance_correction = void 0;
const sequelize_1 = require("sequelize");
class attendance_correction extends sequelize_1.Model {
    correction_id;
    record_id;
    employee_id;
    request_date;
    current_clock_in;
    current_clock_out;
    requested_clock_in;
    requested_clock_out;
    reason;
    status;
    approved_by;
    approved_at;
    rejection_reason;
    created_at;
    updated_at;
    is_deleted;
    // attendance_correction belongsTo attendance_record via record_id
    record;
    getRecord;
    setRecord;
    createRecord;
    // attendance_correction belongsTo employee via employee_id
    employee;
    getEmployee;
    setEmployee;
    createEmployee;
    // attendance_correction belongsTo employee via approved_by
    approved_by_employee;
    getApproved_by_employee;
    setApproved_by_employee;
    createApproved_by_employee;
    static initModel(sequelize) {
        return attendance_correction.init({
            correction_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            record_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'attendance_record',
                    key: 'record_id'
                }
            },
            employee_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'employee',
                    key: 'employee_id'
                }
            },
            request_date: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false
            },
            current_clock_in: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true
            },
            current_clock_out: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true
            },
            requested_clock_in: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true
            },
            requested_clock_out: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true
            },
            reason: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: false
            },
            status: {
                type: sequelize_1.DataTypes.ENUM('Pending', 'Approved', 'Rejected'),
                allowNull: true,
                defaultValue: "Pending"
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
            rejection_reason: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            is_deleted: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 0
            }
        }, {
            sequelize,
            tableName: 'attendance_correction',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "correction_id" },
                    ]
                },
                {
                    name: "record_id",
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
exports.attendance_correction = attendance_correction;
//# sourceMappingURL=attendance_correction.js.map