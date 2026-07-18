"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = exports.work_schedule = exports.user = exports.salary_structure_detail = exports.salary_structure = exports.salary_component = exports.role_permission = exports.role = exports.refresh_token = exports.position = exports.permission = exports.performance_review_detail = exports.performance_review = exports.performance_form = exports.performance_cycle = exports.performance_criteria = exports.payroll_period = exports.payroll_entry_detail = exports.payroll_entry = exports.notifications = exports.notification = exports.leave_type = exports.leave_approver = exports.leave_application_approver = exports.leave_application = exports.employee_schedule = exports.employee_salary = exports.employee_leave_balance = exports.employee = exports.department = exports.company = exports.attendance_record = exports.attendance_correction = exports.attendance_config = void 0;
exports.initModels = initModels;
const attendance_config_1 = require("./attendance_config");
Object.defineProperty(exports, "attendance_config", { enumerable: true, get: function () { return attendance_config_1.attendance_config; } });
const attendance_correction_1 = require("./attendance_correction");
Object.defineProperty(exports, "attendance_correction", { enumerable: true, get: function () { return attendance_correction_1.attendance_correction; } });
const attendance_record_1 = require("./attendance_record");
Object.defineProperty(exports, "attendance_record", { enumerable: true, get: function () { return attendance_record_1.attendance_record; } });
const company_1 = require("./company");
Object.defineProperty(exports, "company", { enumerable: true, get: function () { return company_1.company; } });
const department_1 = require("./department");
Object.defineProperty(exports, "department", { enumerable: true, get: function () { return department_1.department; } });
const employee_1 = require("./employee");
Object.defineProperty(exports, "employee", { enumerable: true, get: function () { return employee_1.employee; } });
const employee_leave_balance_1 = require("./employee_leave_balance");
Object.defineProperty(exports, "employee_leave_balance", { enumerable: true, get: function () { return employee_leave_balance_1.employee_leave_balance; } });
const employee_salary_1 = require("./employee_salary");
Object.defineProperty(exports, "employee_salary", { enumerable: true, get: function () { return employee_salary_1.employee_salary; } });
const employee_schedule_1 = require("./employee_schedule");
Object.defineProperty(exports, "employee_schedule", { enumerable: true, get: function () { return employee_schedule_1.employee_schedule; } });
const leave_application_1 = require("./leave_application");
Object.defineProperty(exports, "leave_application", { enumerable: true, get: function () { return leave_application_1.leave_application; } });
const leave_application_approver_1 = require("./leave_application_approver");
Object.defineProperty(exports, "leave_application_approver", { enumerable: true, get: function () { return leave_application_approver_1.leave_application_approver; } });
const leave_approver_1 = require("./leave_approver");
Object.defineProperty(exports, "leave_approver", { enumerable: true, get: function () { return leave_approver_1.leave_approver; } });
const leave_type_1 = require("./leave_type");
Object.defineProperty(exports, "leave_type", { enumerable: true, get: function () { return leave_type_1.leave_type; } });
const notification_1 = require("./notification");
Object.defineProperty(exports, "notification", { enumerable: true, get: function () { return notification_1.notification; } });
const notifications_1 = require("./notifications");
Object.defineProperty(exports, "notifications", { enumerable: true, get: function () { return notifications_1.notifications; } });
const payroll_entry_1 = require("./payroll_entry");
Object.defineProperty(exports, "payroll_entry", { enumerable: true, get: function () { return payroll_entry_1.payroll_entry; } });
const payroll_entry_detail_1 = require("./payroll_entry_detail");
Object.defineProperty(exports, "payroll_entry_detail", { enumerable: true, get: function () { return payroll_entry_detail_1.payroll_entry_detail; } });
const payroll_period_1 = require("./payroll_period");
Object.defineProperty(exports, "payroll_period", { enumerable: true, get: function () { return payroll_period_1.payroll_period; } });
const performance_criteria_1 = require("./performance_criteria");
Object.defineProperty(exports, "performance_criteria", { enumerable: true, get: function () { return performance_criteria_1.performance_criteria; } });
const performance_cycle_1 = require("./performance_cycle");
Object.defineProperty(exports, "performance_cycle", { enumerable: true, get: function () { return performance_cycle_1.performance_cycle; } });
const performance_form_1 = require("./performance_form");
Object.defineProperty(exports, "performance_form", { enumerable: true, get: function () { return performance_form_1.performance_form; } });
const performance_review_1 = require("./performance_review");
Object.defineProperty(exports, "performance_review", { enumerable: true, get: function () { return performance_review_1.performance_review; } });
const performance_review_detail_1 = require("./performance_review_detail");
Object.defineProperty(exports, "performance_review_detail", { enumerable: true, get: function () { return performance_review_detail_1.performance_review_detail; } });
const permission_1 = require("./permission");
Object.defineProperty(exports, "permission", { enumerable: true, get: function () { return permission_1.permission; } });
const position_1 = require("./position");
Object.defineProperty(exports, "position", { enumerable: true, get: function () { return position_1.position; } });
const refresh_token_1 = require("./refresh_token");
Object.defineProperty(exports, "refresh_token", { enumerable: true, get: function () { return refresh_token_1.refresh_token; } });
const role_1 = require("./role");
Object.defineProperty(exports, "role", { enumerable: true, get: function () { return role_1.role; } });
const role_permission_1 = require("./role_permission");
Object.defineProperty(exports, "role_permission", { enumerable: true, get: function () { return role_permission_1.role_permission; } });
const salary_component_1 = require("./salary_component");
Object.defineProperty(exports, "salary_component", { enumerable: true, get: function () { return salary_component_1.salary_component; } });
const salary_structure_1 = require("./salary_structure");
Object.defineProperty(exports, "salary_structure", { enumerable: true, get: function () { return salary_structure_1.salary_structure; } });
const salary_structure_detail_1 = require("./salary_structure_detail");
Object.defineProperty(exports, "salary_structure_detail", { enumerable: true, get: function () { return salary_structure_detail_1.salary_structure_detail; } });
const user_1 = require("./user");
Object.defineProperty(exports, "user", { enumerable: true, get: function () { return user_1.user; } });
const work_schedule_1 = require("./work_schedule");
Object.defineProperty(exports, "work_schedule", { enumerable: true, get: function () { return work_schedule_1.work_schedule; } });
const db_config_1 = __importDefault(require("../config/db.config"));
function initModels(sequelize) {
    const attendance_config = attendance_config_1.attendance_config.initModel(sequelize);
    const attendance_correction = attendance_correction_1.attendance_correction.initModel(sequelize);
    const attendance_record = attendance_record_1.attendance_record.initModel(sequelize);
    const company = company_1.company.initModel(sequelize);
    const department = department_1.department.initModel(sequelize);
    const employee = employee_1.employee.initModel(sequelize);
    const employee_leave_balance = employee_leave_balance_1.employee_leave_balance.initModel(sequelize);
    const employee_salary = employee_salary_1.employee_salary.initModel(sequelize);
    const employee_schedule = employee_schedule_1.employee_schedule.initModel(sequelize);
    const leave_application = leave_application_1.leave_application.initModel(sequelize);
    const leave_application_approver = leave_application_approver_1.leave_application_approver.initModel(sequelize);
    const leave_approver = leave_approver_1.leave_approver.initModel(sequelize);
    const leave_type = leave_type_1.leave_type.initModel(sequelize);
    const notification = notification_1.notification.initModel(sequelize);
    const notifications = notifications_1.notifications.initModel(sequelize);
    const payroll_entry = payroll_entry_1.payroll_entry.initModel(sequelize);
    const payroll_entry_detail = payroll_entry_detail_1.payroll_entry_detail.initModel(sequelize);
    const payroll_period = payroll_period_1.payroll_period.initModel(sequelize);
    const performance_criteria = performance_criteria_1.performance_criteria.initModel(sequelize);
    const performance_cycle = performance_cycle_1.performance_cycle.initModel(sequelize);
    const performance_form = performance_form_1.performance_form.initModel(sequelize);
    const performance_review = performance_review_1.performance_review.initModel(sequelize);
    const performance_review_detail = performance_review_detail_1.performance_review_detail.initModel(sequelize);
    const permission = permission_1.permission.initModel(sequelize);
    const position = position_1.position.initModel(sequelize);
    const refresh_token = refresh_token_1.refresh_token.initModel(sequelize);
    const role = role_1.role.initModel(sequelize);
    const role_permission = role_permission_1.role_permission.initModel(sequelize);
    const salary_component = salary_component_1.salary_component.initModel(sequelize);
    const salary_structure = salary_structure_1.salary_structure.initModel(sequelize);
    const salary_structure_detail = salary_structure_detail_1.salary_structure_detail.initModel(sequelize);
    const user = user_1.user.initModel(sequelize);
    const work_schedule = work_schedule_1.work_schedule.initModel(sequelize);
    permission.belongsToMany(role, { as: 'role_id_roles', through: role_permission, foreignKey: "permission_id", otherKey: "role_id" });
    role.belongsToMany(permission, { as: 'permission_id_permissions', through: role_permission, foreignKey: "role_id", otherKey: "permission_id" });
    attendance_correction.belongsTo(attendance_record, { as: "record", foreignKey: "record_id" });
    attendance_record.hasMany(attendance_correction, { as: "attendance_corrections", foreignKey: "record_id" });
    employee.belongsTo(company, { as: "company", foreignKey: "company_id" });
    company.hasMany(employee, { as: "employees", foreignKey: "company_id" });
    employee.belongsTo(department, { as: "department_department", foreignKey: "department_id" });
    department.hasMany(employee, { as: "employees", foreignKey: "department_id" });
    leave_approver.belongsTo(department, { as: "department", foreignKey: "department_id" });
    department.hasMany(leave_approver, { as: "leave_approvers", foreignKey: "department_id" });
    position.belongsTo(department, { as: "department", foreignKey: "department_id" });
    department.hasMany(position, { as: "positions", foreignKey: "department_id" });
    attendance_config.belongsTo(employee, { as: "employee", foreignKey: "employee_id" });
    employee.hasMany(attendance_config, { as: "attendance_configs", foreignKey: "employee_id" });
    attendance_correction.belongsTo(employee, { as: "employee", foreignKey: "employee_id" });
    employee.hasMany(attendance_correction, { as: "attendance_corrections", foreignKey: "employee_id" });
    attendance_correction.belongsTo(employee, { as: "approved_by_employee", foreignKey: "approved_by" });
    employee.hasMany(attendance_correction, { as: "approved_by_attendance_corrections", foreignKey: "approved_by" });
    attendance_record.belongsTo(employee, { as: "employee", foreignKey: "employee_id" });
    employee.hasMany(attendance_record, { as: "attendance_records", foreignKey: "employee_id" });
    attendance_record.belongsTo(employee, { as: "approved_by_employee", foreignKey: "approved_by" });
    employee.hasMany(attendance_record, { as: "approved_by_attendance_records", foreignKey: "approved_by" });
    department.belongsTo(employee, { as: "manager", foreignKey: "manager_id" });
    employee.hasMany(department, { as: "departments", foreignKey: "manager_id" });
    employee.belongsTo(employee, { as: "manager", foreignKey: "manager_id" });
    employee.hasMany(employee, { as: "employees", foreignKey: "manager_id" });
    employee_leave_balance.belongsTo(employee, { as: "employee", foreignKey: "employee_id" });
    employee.hasMany(employee_leave_balance, { as: "employee_leave_balances", foreignKey: "employee_id" });
    employee_salary.belongsTo(employee, { as: "employee", foreignKey: "employee_id" });
    employee.hasMany(employee_salary, { as: "employee_salaries", foreignKey: "employee_id" });
    employee_schedule.belongsTo(employee, { as: "employee", foreignKey: "employee_id" });
    employee.hasMany(employee_schedule, { as: "employee_schedules", foreignKey: "employee_id" });
    leave_application.belongsTo(employee, { as: "replacement_person", foreignKey: "replacement_person_id" });
    employee.hasMany(leave_application, { as: "leave_applications", foreignKey: "replacement_person_id" });
    leave_application.belongsTo(employee, { as: "employee", foreignKey: "employee_id" });
    employee.hasMany(leave_application, { as: "employee_leave_applications", foreignKey: "employee_id" });
    leave_application.belongsTo(employee, { as: "approved_by_employee", foreignKey: "approved_by" });
    employee.hasMany(leave_application, { as: "approved_by_leave_applications", foreignKey: "approved_by" });
    leave_approver.belongsTo(employee, { as: "employee", foreignKey: "employee_id" });
    employee.hasMany(leave_approver, { as: "leave_approvers", foreignKey: "employee_id" });
    notifications.belongsTo(employee, { as: "recipient", foreignKey: "recipient_id" });
    employee.hasMany(notifications, { as: "notifications", foreignKey: "recipient_id" });
    payroll_entry.belongsTo(employee, { as: "employee", foreignKey: "employee_id" });
    employee.hasMany(payroll_entry, { as: "payroll_entries", foreignKey: "employee_id" });
    performance_review.belongsTo(employee, { as: "employee", foreignKey: "employee_id" });
    employee.hasMany(performance_review, { as: "performance_reviews", foreignKey: "employee_id" });
    performance_review.belongsTo(employee, { as: "reviewer", foreignKey: "reviewer_id" });
    employee.hasMany(performance_review, { as: "reviewer_performance_reviews", foreignKey: "reviewer_id" });
    user.belongsTo(employee, { as: "employee", foreignKey: "employee_id" });
    employee.hasOne(user, { as: "user", foreignKey: "employee_id" });
    leave_application_approver.belongsTo(leave_application, { as: "application", foreignKey: "application_id" });
    leave_application.hasMany(leave_application_approver, { as: "leave_application_approvers", foreignKey: "application_id" });
    leave_application_approver.belongsTo(leave_approver, { as: "approver", foreignKey: "approver_id" });
    leave_approver.hasMany(leave_application_approver, { as: "leave_application_approvers", foreignKey: "approver_id" });
    employee_leave_balance.belongsTo(leave_type, { as: "leave_type", foreignKey: "leave_type_id" });
    leave_type.hasMany(employee_leave_balance, { as: "employee_leave_balances", foreignKey: "leave_type_id" });
    leave_application.belongsTo(leave_type, { as: "leave_type", foreignKey: "leave_type_id" });
    leave_type.hasMany(leave_application, { as: "leave_applications", foreignKey: "leave_type_id" });
    leave_approver.belongsTo(leave_type, { as: "leave_type", foreignKey: "leave_type_id" });
    leave_type.hasMany(leave_approver, { as: "leave_approvers", foreignKey: "leave_type_id" });
    payroll_entry_detail.belongsTo(payroll_entry, { as: "entry", foreignKey: "entry_id" });
    payroll_entry.hasMany(payroll_entry_detail, { as: "payroll_entry_details", foreignKey: "entry_id" });
    payroll_entry.belongsTo(payroll_period, { as: "period", foreignKey: "period_id" });
    payroll_period.hasMany(payroll_entry, { as: "payroll_entries", foreignKey: "period_id" });
    performance_review_detail.belongsTo(performance_criteria, { as: "criterion", foreignKey: "criteria_id" });
    performance_criteria.hasMany(performance_review_detail, { as: "performance_review_details", foreignKey: "criteria_id" });
    performance_review.belongsTo(performance_cycle, { as: "cycle", foreignKey: "cycle_id" });
    performance_cycle.hasMany(performance_review, { as: "performance_reviews", foreignKey: "cycle_id" });
    performance_criteria.belongsTo(performance_form, { as: "form", foreignKey: "form_id" });
    performance_form.hasMany(performance_criteria, { as: "performance_criteria", foreignKey: "form_id" });
    performance_review.belongsTo(performance_form, { as: "form", foreignKey: "form_id" });
    performance_form.hasMany(performance_review, { as: "performance_reviews", foreignKey: "form_id" });
    performance_review_detail.belongsTo(performance_review, { as: "review", foreignKey: "review_id" });
    performance_review.hasMany(performance_review_detail, { as: "performance_review_details", foreignKey: "review_id" });
    role_permission.belongsTo(permission, { as: "permission", foreignKey: "permission_id" });
    permission.hasMany(role_permission, { as: "role_permissions", foreignKey: "permission_id" });
    employee.belongsTo(position, { as: "position", foreignKey: "position_id" });
    position.hasMany(employee, { as: "employees", foreignKey: "position_id" });
    role_permission.belongsTo(role, { as: "role", foreignKey: "role_id" });
    role.hasMany(role_permission, { as: "role_permissions", foreignKey: "role_id" });
    user.belongsTo(role, { as: "role", foreignKey: "role_id" });
    role.hasMany(user, { as: "users", foreignKey: "role_id" });
    payroll_entry_detail.belongsTo(salary_component, { as: "component", foreignKey: "component_id" });
    salary_component.hasMany(payroll_entry_detail, { as: "payroll_entry_details", foreignKey: "component_id" });
    salary_structure_detail.belongsTo(salary_component, { as: "component", foreignKey: "component_id" });
    salary_component.hasMany(salary_structure_detail, { as: "salary_structure_details", foreignKey: "component_id" });
    employee_salary.belongsTo(salary_structure, { as: "structure", foreignKey: "structure_id" });
    salary_structure.hasMany(employee_salary, { as: "employee_salaries", foreignKey: "structure_id" });
    salary_structure_detail.belongsTo(salary_structure, { as: "structure", foreignKey: "structure_id" });
    salary_structure.hasMany(salary_structure_detail, { as: "salary_structure_details", foreignKey: "structure_id" });
    notification.belongsTo(user, { as: "user", foreignKey: "user_id" });
    user.hasMany(notification, { as: "notifications", foreignKey: "user_id" });
    refresh_token.belongsTo(user, { as: "user", foreignKey: "user_id" });
    user.hasMany(refresh_token, { as: "refresh_tokens", foreignKey: "user_id" });
    employee_schedule.belongsTo(work_schedule, { as: "schedule", foreignKey: "schedule_id" });
    work_schedule.hasMany(employee_schedule, { as: "employee_schedules", foreignKey: "schedule_id" });
    return {
        sequelize: sequelize,
        attendance_config: attendance_config,
        attendance_correction: attendance_correction,
        attendance_record: attendance_record,
        company: company,
        department: department,
        employee: employee,
        employee_leave_balance: employee_leave_balance,
        employee_salary: employee_salary,
        employee_schedule: employee_schedule,
        leave_application: leave_application,
        leave_application_approver: leave_application_approver,
        leave_approver: leave_approver,
        leave_type: leave_type,
        notification: notification,
        notifications: notifications,
        payroll_entry: payroll_entry,
        payroll_entry_detail: payroll_entry_detail,
        payroll_period: payroll_period,
        performance_criteria: performance_criteria,
        performance_cycle: performance_cycle,
        performance_form: performance_form,
        performance_review: performance_review,
        performance_review_detail: performance_review_detail,
        permission: permission,
        position: position,
        refresh_token: refresh_token,
        role: role,
        role_permission: role_permission,
        salary_component: salary_component,
        salary_structure: salary_structure,
        salary_structure_detail: salary_structure_detail,
        user: user,
        work_schedule: work_schedule,
    };
}
exports.db = initModels(db_config_1.default);
//# sourceMappingURL=init-models.js.map