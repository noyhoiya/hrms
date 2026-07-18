"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.employee = void 0;
const sequelize_1 = require("sequelize");
class employee extends sequelize_1.Model {
    employee_id;
    employee_code;
    first_name;
    last_name;
    gender;
    date_of_birth;
    email;
    phone;
    address;
    city;
    state;
    postal_code;
    country;
    hire_date;
    position_id;
    department_id;
    manager_id;
    employment_type;
    status;
    profile_picture;
    created_at;
    updated_at;
    company_id;
    // employee belongsTo company via company_id
    company;
    getCompany;
    setCompany;
    createCompany;
    // employee belongsTo department via department_id
    department_department;
    getDepartment_department;
    setDepartment_department;
    createDepartment_department;
    // employee hasMany attendance_config via employee_id
    attendance_configs;
    getAttendance_configs;
    setAttendance_configs;
    addAttendance_config;
    addAttendance_configs;
    createAttendance_config;
    removeAttendance_config;
    removeAttendance_configs;
    hasAttendance_config;
    hasAttendance_configs;
    countAttendance_configs;
    // employee hasMany attendance_correction via employee_id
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
    // employee hasMany attendance_correction via approved_by
    approved_by_attendance_corrections;
    getApproved_by_attendance_corrections;
    setApproved_by_attendance_corrections;
    addApproved_by_attendance_correction;
    addApproved_by_attendance_corrections;
    createApproved_by_attendance_correction;
    removeApproved_by_attendance_correction;
    removeApproved_by_attendance_corrections;
    hasApproved_by_attendance_correction;
    hasApproved_by_attendance_corrections;
    countApproved_by_attendance_corrections;
    // employee hasMany attendance_record via employee_id
    attendance_records;
    getAttendance_records;
    setAttendance_records;
    addAttendance_record;
    addAttendance_records;
    createAttendance_record;
    removeAttendance_record;
    removeAttendance_records;
    hasAttendance_record;
    hasAttendance_records;
    countAttendance_records;
    // employee hasMany attendance_record via approved_by
    approved_by_attendance_records;
    getApproved_by_attendance_records;
    setApproved_by_attendance_records;
    addApproved_by_attendance_record;
    addApproved_by_attendance_records;
    createApproved_by_attendance_record;
    removeApproved_by_attendance_record;
    removeApproved_by_attendance_records;
    hasApproved_by_attendance_record;
    hasApproved_by_attendance_records;
    countApproved_by_attendance_records;
    // employee hasMany department via manager_id
    departments;
    getDepartments;
    setDepartments;
    addDepartment;
    addDepartments;
    createDepartment;
    removeDepartment;
    removeDepartments;
    hasDepartment;
    hasDepartments;
    countDepartments;
    // employee belongsTo employee via manager_id
    manager;
    getManager;
    setManager;
    createManager;
    // employee hasMany employee_leave_balance via employee_id
    employee_leave_balances;
    getEmployee_leave_balances;
    setEmployee_leave_balances;
    addEmployee_leave_balance;
    addEmployee_leave_balances;
    createEmployee_leave_balance;
    removeEmployee_leave_balance;
    removeEmployee_leave_balances;
    hasEmployee_leave_balance;
    hasEmployee_leave_balances;
    countEmployee_leave_balances;
    // employee hasMany employee_salary via employee_id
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
    // employee hasMany employee_schedule via employee_id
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
    // employee hasMany leave_application via replacement_person_id
    leave_applications;
    getLeave_applications;
    setLeave_applications;
    addLeave_application;
    addLeave_applications;
    createLeave_application;
    removeLeave_application;
    removeLeave_applications;
    hasLeave_application;
    hasLeave_applications;
    countLeave_applications;
    // employee hasMany leave_application via employee_id
    employee_leave_applications;
    getEmployee_leave_applications;
    setEmployee_leave_applications;
    addEmployee_leave_application;
    addEmployee_leave_applications;
    createEmployee_leave_application;
    removeEmployee_leave_application;
    removeEmployee_leave_applications;
    hasEmployee_leave_application;
    hasEmployee_leave_applications;
    countEmployee_leave_applications;
    // employee hasMany leave_application via approved_by
    approved_by_leave_applications;
    getApproved_by_leave_applications;
    setApproved_by_leave_applications;
    addApproved_by_leave_application;
    addApproved_by_leave_applications;
    createApproved_by_leave_application;
    removeApproved_by_leave_application;
    removeApproved_by_leave_applications;
    hasApproved_by_leave_application;
    hasApproved_by_leave_applications;
    countApproved_by_leave_applications;
    // employee hasMany leave_approver via employee_id
    leave_approvers;
    getLeave_approvers;
    setLeave_approvers;
    addLeave_approver;
    addLeave_approvers;
    createLeave_approver;
    removeLeave_approver;
    removeLeave_approvers;
    hasLeave_approver;
    hasLeave_approvers;
    countLeave_approvers;
    // employee hasMany notifications via recipient_id
    notifications;
    getNotifications;
    setNotifications;
    addNotification;
    addNotifications;
    createNotification;
    removeNotification;
    removeNotifications;
    hasNotification;
    hasNotifications;
    countNotifications;
    // employee hasMany payroll_entry via employee_id
    payroll_entries;
    getPayroll_entries;
    setPayroll_entries;
    addPayroll_entry;
    addPayroll_entries;
    createPayroll_entry;
    removePayroll_entry;
    removePayroll_entries;
    hasPayroll_entry;
    hasPayroll_entries;
    countPayroll_entries;
    // employee hasMany performance_review via employee_id
    performance_reviews;
    getPerformance_reviews;
    setPerformance_reviews;
    addPerformance_review;
    addPerformance_reviews;
    createPerformance_review;
    removePerformance_review;
    removePerformance_reviews;
    hasPerformance_review;
    hasPerformance_reviews;
    countPerformance_reviews;
    // employee hasMany performance_review via reviewer_id
    reviewer_performance_reviews;
    getReviewer_performance_reviews;
    setReviewer_performance_reviews;
    addReviewer_performance_review;
    addReviewer_performance_reviews;
    createReviewer_performance_review;
    removeReviewer_performance_review;
    removeReviewer_performance_reviews;
    hasReviewer_performance_review;
    hasReviewer_performance_reviews;
    countReviewer_performance_reviews;
    // employee hasOne user via employee_id
    user;
    getUser;
    setUser;
    createUser;
    // employee belongsTo position via position_id
    position;
    getPosition;
    setPosition;
    createPosition;
    static initModel(sequelize) {
        return employee.init({
            employee_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            employee_code: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true,
                unique: "employee_code"
            },
            first_name: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: false
            },
            last_name: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: false
            },
            gender: {
                type: sequelize_1.DataTypes.ENUM('Male', 'Female', 'Other'),
                allowNull: true
            },
            date_of_birth: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: true
            },
            email: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: true,
                unique: "email"
            },
            phone: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true
            },
            address: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            city: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true
            },
            state: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true
            },
            postal_code: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true
            },
            country: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true
            },
            hire_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            position_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'position',
                    key: 'position_id'
                }
            },
            department_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'department',
                    key: 'department_id'
                }
            },
            manager_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'employee',
                    key: 'employee_id'
                }
            },
            employment_type: {
                type: sequelize_1.DataTypes.ENUM('Full-time', 'Part-time', 'Contract', 'Temporary'),
                allowNull: true
            },
            status: {
                type: sequelize_1.DataTypes.ENUM('Active', 'Inactive', 'Suspended', 'Terminated'),
                allowNull: true,
                defaultValue: "Active"
            },
            profile_picture: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true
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
            tableName: 'employee',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "employee_id" },
                    ]
                },
                {
                    name: "employee_code",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "employee_code" },
                    ]
                },
                {
                    name: "email",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "email" },
                    ]
                },
                {
                    name: "employees_positions_FK",
                    using: "BTREE",
                    fields: [
                        { name: "position_id" },
                    ]
                },
                {
                    name: "employees_employees_FK",
                    using: "BTREE",
                    fields: [
                        { name: "manager_id" },
                    ]
                },
                {
                    name: "employees_departments_FK",
                    using: "BTREE",
                    fields: [
                        { name: "department_id" },
                    ]
                },
                {
                    name: "employees_company_FK_idx",
                    using: "BTREE",
                    fields: [
                        { name: "company_id" },
                    ]
                },
            ]
        });
    }
}
exports.employee = employee;
//# sourceMappingURL=employee.js.map