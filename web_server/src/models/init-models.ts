import type { Sequelize } from "sequelize";
import { attendance_config as _attendance_config } from "./attendance_config";
import type { attendance_configAttributes, attendance_configCreationAttributes } from "./attendance_config";
import { attendance_correction as _attendance_correction } from "./attendance_correction";
import type { attendance_correctionAttributes, attendance_correctionCreationAttributes } from "./attendance_correction";
import { attendance_record as _attendance_record } from "./attendance_record";
import type { attendance_recordAttributes, attendance_recordCreationAttributes } from "./attendance_record";
import { company as _company } from "./company";
import type { companyAttributes, companyCreationAttributes } from "./company";
import { department as _department } from "./department";
import type { departmentAttributes, departmentCreationAttributes } from "./department";
import { employee as _employee } from "./employee";
import type { employeeAttributes, employeeCreationAttributes } from "./employee";
import { employee_leave_balance as _employee_leave_balance } from "./employee_leave_balance";
import type { employee_leave_balanceAttributes, employee_leave_balanceCreationAttributes } from "./employee_leave_balance";
import { employee_salary as _employee_salary } from "./employee_salary";
import type { employee_salaryAttributes, employee_salaryCreationAttributes } from "./employee_salary";
import { employee_schedule as _employee_schedule } from "./employee_schedule";
import type { employee_scheduleAttributes, employee_scheduleCreationAttributes } from "./employee_schedule";
import { leave_application as _leave_application } from "./leave_application";
import type { leave_applicationAttributes, leave_applicationCreationAttributes } from "./leave_application";
import { leave_application_approver as _leave_application_approver } from "./leave_application_approver";
import type { leave_application_approverAttributes, leave_application_approverCreationAttributes } from "./leave_application_approver";
import { leave_approver as _leave_approver } from "./leave_approver";
import type { leave_approverAttributes, leave_approverCreationAttributes } from "./leave_approver";
import { leave_type as _leave_type } from "./leave_type";
import type { leave_typeAttributes, leave_typeCreationAttributes } from "./leave_type";
import { notification as _notification } from "./notification";
import type { notificationAttributes, notificationCreationAttributes } from "./notification";
import { notifications as _notifications } from "./notifications";
import type { notificationsAttributes, notificationsCreationAttributes } from "./notifications";
import { payroll_entry as _payroll_entry } from "./payroll_entry";
import type { payroll_entryAttributes, payroll_entryCreationAttributes } from "./payroll_entry";
import { payroll_entry_detail as _payroll_entry_detail } from "./payroll_entry_detail";
import type { payroll_entry_detailAttributes, payroll_entry_detailCreationAttributes } from "./payroll_entry_detail";
import { payroll_period as _payroll_period } from "./payroll_period";
import type { payroll_periodAttributes, payroll_periodCreationAttributes } from "./payroll_period";
import { performance_criteria as _performance_criteria } from "./performance_criteria";
import type { performance_criteriaAttributes, performance_criteriaCreationAttributes } from "./performance_criteria";
import { performance_cycle as _performance_cycle } from "./performance_cycle";
import type { performance_cycleAttributes, performance_cycleCreationAttributes } from "./performance_cycle";
import { performance_form as _performance_form } from "./performance_form";
import type { performance_formAttributes, performance_formCreationAttributes } from "./performance_form";
import { performance_review as _performance_review } from "./performance_review";
import type { performance_reviewAttributes, performance_reviewCreationAttributes } from "./performance_review";
import { performance_review_detail as _performance_review_detail } from "./performance_review_detail";
import type { performance_review_detailAttributes, performance_review_detailCreationAttributes } from "./performance_review_detail";
import { permission as _permission } from "./permission";
import type { permissionAttributes, permissionCreationAttributes } from "./permission";
import { position as _position } from "./position";
import type { positionAttributes, positionCreationAttributes } from "./position";
import { refresh_token as _refresh_token } from "./refresh_token";
import type { refresh_tokenAttributes, refresh_tokenCreationAttributes } from "./refresh_token";
import { role as _role } from "./role";
import type { roleAttributes, roleCreationAttributes } from "./role";
import { role_permission as _role_permission } from "./role_permission";
import type { role_permissionAttributes, role_permissionCreationAttributes } from "./role_permission";
import { salary_component as _salary_component } from "./salary_component";
import type { salary_componentAttributes, salary_componentCreationAttributes } from "./salary_component";
import { salary_structure as _salary_structure } from "./salary_structure";
import type { salary_structureAttributes, salary_structureCreationAttributes } from "./salary_structure";
import { salary_structure_detail as _salary_structure_detail } from "./salary_structure_detail";
import type { salary_structure_detailAttributes, salary_structure_detailCreationAttributes } from "./salary_structure_detail";
import { user as _user } from "./user";
import type { userAttributes, userCreationAttributes } from "./user";
import { work_schedule as _work_schedule } from "./work_schedule";
import type { work_scheduleAttributes, work_scheduleCreationAttributes } from "./work_schedule";
import connect from "../config/db.config";
import { sequelize } from "../config/db.config";

export {
  _attendance_config as attendance_config,
  _attendance_correction as attendance_correction,
  _attendance_record as attendance_record,
  _company as company,
  _department as department,
  _employee as employee,
  _employee_leave_balance as employee_leave_balance,
  _employee_salary as employee_salary,
  _employee_schedule as employee_schedule,
  _leave_application as leave_application,
  _leave_application_approver as leave_application_approver,
  _leave_approver as leave_approver,
  _leave_type as leave_type,
  _notification as notification,
  _notifications as notifications,
  _payroll_entry as payroll_entry,
  _payroll_entry_detail as payroll_entry_detail,
  _payroll_period as payroll_period,
  _performance_criteria as performance_criteria,
  _performance_cycle as performance_cycle,
  _performance_form as performance_form,
  _performance_review as performance_review,
  _performance_review_detail as performance_review_detail,
  _permission as permission,
  _position as position,
  _refresh_token as refresh_token,
  _role as role,
  _role_permission as role_permission,
  _salary_component as salary_component,
  _salary_structure as salary_structure,
  _salary_structure_detail as salary_structure_detail,
  _user as user,
  _work_schedule as work_schedule,
};

export type {
  sequelize,
  attendance_configAttributes,
  attendance_configCreationAttributes,
  attendance_correctionAttributes,
  attendance_correctionCreationAttributes,
  attendance_recordAttributes,
  attendance_recordCreationAttributes,
  companyAttributes,
  companyCreationAttributes,
  departmentAttributes,
  departmentCreationAttributes,
  employeeAttributes,
  employeeCreationAttributes,
  employee_leave_balanceAttributes,
  employee_leave_balanceCreationAttributes,
  employee_salaryAttributes,
  employee_salaryCreationAttributes,
  employee_scheduleAttributes,
  employee_scheduleCreationAttributes,
  leave_applicationAttributes,
  leave_applicationCreationAttributes,
  leave_application_approverAttributes,
  leave_application_approverCreationAttributes,
  leave_approverAttributes,
  leave_approverCreationAttributes,
  leave_typeAttributes,
  leave_typeCreationAttributes,
  notificationAttributes,
  notificationCreationAttributes,
  notificationsAttributes,
  notificationsCreationAttributes,
  payroll_entryAttributes,
  payroll_entryCreationAttributes,
  payroll_entry_detailAttributes,
  payroll_entry_detailCreationAttributes,
  payroll_periodAttributes,
  payroll_periodCreationAttributes,
  performance_criteriaAttributes,
  performance_criteriaCreationAttributes,
  performance_cycleAttributes,
  performance_cycleCreationAttributes,
  performance_formAttributes,
  performance_formCreationAttributes,
  performance_reviewAttributes,
  performance_reviewCreationAttributes,
  performance_review_detailAttributes,
  performance_review_detailCreationAttributes,
  permissionAttributes,
  permissionCreationAttributes,
  positionAttributes,
  positionCreationAttributes,
  refresh_tokenAttributes,
  refresh_tokenCreationAttributes,
  roleAttributes,
  roleCreationAttributes,
  role_permissionAttributes,
  role_permissionCreationAttributes,
  salary_componentAttributes,
  salary_componentCreationAttributes,
  salary_structureAttributes,
  salary_structureCreationAttributes,
  salary_structure_detailAttributes,
  salary_structure_detailCreationAttributes,
  userAttributes,
  userCreationAttributes,
  work_scheduleAttributes,
  work_scheduleCreationAttributes,
};

export function initModels(sequelize: Sequelize) {
  const attendance_config = _attendance_config.initModel(sequelize);
  const attendance_correction = _attendance_correction.initModel(sequelize);
  const attendance_record = _attendance_record.initModel(sequelize);
  const company = _company.initModel(sequelize);
  const department = _department.initModel(sequelize);
  const employee = _employee.initModel(sequelize);
  const employee_leave_balance = _employee_leave_balance.initModel(sequelize);
  const employee_salary = _employee_salary.initModel(sequelize);
  const employee_schedule = _employee_schedule.initModel(sequelize);
  const leave_application = _leave_application.initModel(sequelize);
  const leave_application_approver = _leave_application_approver.initModel(sequelize);
  const leave_approver = _leave_approver.initModel(sequelize);
  const leave_type = _leave_type.initModel(sequelize);
  const notification = _notification.initModel(sequelize);
  const notifications = _notifications.initModel(sequelize);
  const payroll_entry = _payroll_entry.initModel(sequelize);
  const payroll_entry_detail = _payroll_entry_detail.initModel(sequelize);
  const payroll_period = _payroll_period.initModel(sequelize);
  const performance_criteria = _performance_criteria.initModel(sequelize);
  const performance_cycle = _performance_cycle.initModel(sequelize);
  const performance_form = _performance_form.initModel(sequelize);
  const performance_review = _performance_review.initModel(sequelize);
  const performance_review_detail = _performance_review_detail.initModel(sequelize);
  const permission = _permission.initModel(sequelize);
  const position = _position.initModel(sequelize);
  const refresh_token = _refresh_token.initModel(sequelize);
  const role = _role.initModel(sequelize);
  const role_permission = _role_permission.initModel(sequelize);
  const salary_component = _salary_component.initModel(sequelize);
  const salary_structure = _salary_structure.initModel(sequelize);
  const salary_structure_detail = _salary_structure_detail.initModel(sequelize);
  const user = _user.initModel(sequelize);
  const work_schedule = _work_schedule.initModel(sequelize);

  permission.belongsToMany(role, { as: 'role_id_roles', through: role_permission, foreignKey: "permission_id", otherKey: "role_id" });
  role.belongsToMany(permission, { as: 'permission_id_permissions', through: role_permission, foreignKey: "role_id", otherKey: "permission_id" });
  attendance_correction.belongsTo(attendance_record, { as: "record", foreignKey: "record_id"});
  attendance_record.hasMany(attendance_correction, { as: "attendance_corrections", foreignKey: "record_id"});
  employee.belongsTo(company, { as: "company", foreignKey: "company_id"});
  company.hasMany(employee, { as: "employees", foreignKey: "company_id"});
  employee.belongsTo(department, { as: "department_department", foreignKey: "department_id"});
  department.hasMany(employee, { as: "employees", foreignKey: "department_id"});
  leave_approver.belongsTo(department, { as: "department", foreignKey: "department_id"});
  department.hasMany(leave_approver, { as: "leave_approvers", foreignKey: "department_id"});
  position.belongsTo(department, { as: "department", foreignKey: "department_id"});
  department.hasMany(position, { as: "positions", foreignKey: "department_id"});
  attendance_config.belongsTo(employee, { as: "employee", foreignKey: "employee_id"});
  employee.hasMany(attendance_config, { as: "attendance_configs", foreignKey: "employee_id"});
  attendance_correction.belongsTo(employee, { as: "employee", foreignKey: "employee_id"});
  employee.hasMany(attendance_correction, { as: "attendance_corrections", foreignKey: "employee_id"});
  attendance_correction.belongsTo(employee, { as: "approved_by_employee", foreignKey: "approved_by"});
  employee.hasMany(attendance_correction, { as: "approved_by_attendance_corrections", foreignKey: "approved_by"});
  attendance_record.belongsTo(employee, { as: "employee", foreignKey: "employee_id"});
  employee.hasMany(attendance_record, { as: "attendance_records", foreignKey: "employee_id"});
  attendance_record.belongsTo(employee, { as: "approved_by_employee", foreignKey: "approved_by"});
  employee.hasMany(attendance_record, { as: "approved_by_attendance_records", foreignKey: "approved_by"});
  department.belongsTo(employee, { as: "manager", foreignKey: "manager_id"});
  employee.hasMany(department, { as: "departments", foreignKey: "manager_id"});
  employee.belongsTo(employee, { as: "manager", foreignKey: "manager_id"});
  employee.hasMany(employee, { as: "employees", foreignKey: "manager_id"});
  employee_leave_balance.belongsTo(employee, { as: "employee", foreignKey: "employee_id"});
  employee.hasMany(employee_leave_balance, { as: "employee_leave_balances", foreignKey: "employee_id"});
  employee_salary.belongsTo(employee, { as: "employee", foreignKey: "employee_id"});
  employee.hasMany(employee_salary, { as: "employee_salaries", foreignKey: "employee_id"});
  employee_schedule.belongsTo(employee, { as: "employee", foreignKey: "employee_id"});
  employee.hasMany(employee_schedule, { as: "employee_schedules", foreignKey: "employee_id"});
  leave_application.belongsTo(employee, { as: "replacement_person", foreignKey: "replacement_person_id"});
  employee.hasMany(leave_application, { as: "leave_applications", foreignKey: "replacement_person_id"});
  leave_application.belongsTo(employee, { as: "employee", foreignKey: "employee_id"});
  employee.hasMany(leave_application, { as: "employee_leave_applications", foreignKey: "employee_id"});
  leave_application.belongsTo(employee, { as: "approved_by_employee", foreignKey: "approved_by"});
  employee.hasMany(leave_application, { as: "approved_by_leave_applications", foreignKey: "approved_by"});
  leave_approver.belongsTo(employee, { as: "employee", foreignKey: "employee_id"});
  employee.hasMany(leave_approver, { as: "leave_approvers", foreignKey: "employee_id"});
  notifications.belongsTo(employee, { as: "recipient", foreignKey: "recipient_id"});
  employee.hasMany(notifications, { as: "notifications", foreignKey: "recipient_id"});
  payroll_entry.belongsTo(employee, { as: "employee", foreignKey: "employee_id"});
  employee.hasMany(payroll_entry, { as: "payroll_entries", foreignKey: "employee_id"});
  performance_review.belongsTo(employee, { as: "employee", foreignKey: "employee_id"});
  employee.hasMany(performance_review, { as: "performance_reviews", foreignKey: "employee_id"});
  performance_review.belongsTo(employee, { as: "reviewer", foreignKey: "reviewer_id"});
  employee.hasMany(performance_review, { as: "reviewer_performance_reviews", foreignKey: "reviewer_id"});
  user.belongsTo(employee, { as: "employee", foreignKey: "employee_id"});
  employee.hasOne(user, { as: "user", foreignKey: "employee_id"});
  leave_application_approver.belongsTo(leave_application, { as: "application", foreignKey: "application_id"});
  leave_application.hasMany(leave_application_approver, { as: "leave_application_approvers", foreignKey: "application_id"});
  leave_application_approver.belongsTo(leave_approver, { as: "approver", foreignKey: "approver_id"});
  leave_approver.hasMany(leave_application_approver, { as: "leave_application_approvers", foreignKey: "approver_id"});
  employee_leave_balance.belongsTo(leave_type, { as: "leave_type", foreignKey: "leave_type_id"});
  leave_type.hasMany(employee_leave_balance, { as: "employee_leave_balances", foreignKey: "leave_type_id"});
  leave_application.belongsTo(leave_type, { as: "leave_type", foreignKey: "leave_type_id"});
  leave_type.hasMany(leave_application, { as: "leave_applications", foreignKey: "leave_type_id"});
  leave_approver.belongsTo(leave_type, { as: "leave_type", foreignKey: "leave_type_id"});
  leave_type.hasMany(leave_approver, { as: "leave_approvers", foreignKey: "leave_type_id"});
  payroll_entry_detail.belongsTo(payroll_entry, { as: "entry", foreignKey: "entry_id"});
  payroll_entry.hasMany(payroll_entry_detail, { as: "payroll_entry_details", foreignKey: "entry_id"});
  payroll_entry.belongsTo(payroll_period, { as: "period", foreignKey: "period_id"});
  payroll_period.hasMany(payroll_entry, { as: "payroll_entries", foreignKey: "period_id"});
  performance_review_detail.belongsTo(performance_criteria, { as: "criterion", foreignKey: "criteria_id"});
  performance_criteria.hasMany(performance_review_detail, { as: "performance_review_details", foreignKey: "criteria_id"});
  performance_review.belongsTo(performance_cycle, { as: "cycle", foreignKey: "cycle_id"});
  performance_cycle.hasMany(performance_review, { as: "performance_reviews", foreignKey: "cycle_id"});
  performance_criteria.belongsTo(performance_form, { as: "form", foreignKey: "form_id"});
  performance_form.hasMany(performance_criteria, { as: "performance_criteria", foreignKey: "form_id"});
  performance_review.belongsTo(performance_form, { as: "form", foreignKey: "form_id"});
  performance_form.hasMany(performance_review, { as: "performance_reviews", foreignKey: "form_id"});
  performance_review_detail.belongsTo(performance_review, { as: "review", foreignKey: "review_id"});
  performance_review.hasMany(performance_review_detail, { as: "performance_review_details", foreignKey: "review_id"});
  role_permission.belongsTo(permission, { as: "permission", foreignKey: "permission_id"});
  permission.hasMany(role_permission, { as: "role_permissions", foreignKey: "permission_id"});
  employee.belongsTo(position, { as: "position", foreignKey: "position_id"});
  position.hasMany(employee, { as: "employees", foreignKey: "position_id"});
  role_permission.belongsTo(role, { as: "role", foreignKey: "role_id"});
  role.hasMany(role_permission, { as: "role_permissions", foreignKey: "role_id"});
  user.belongsTo(role, { as: "role", foreignKey: "role_id"});
  role.hasMany(user, { as: "users", foreignKey: "role_id"});
  payroll_entry_detail.belongsTo(salary_component, { as: "component", foreignKey: "component_id"});
  salary_component.hasMany(payroll_entry_detail, { as: "payroll_entry_details", foreignKey: "component_id"});
  salary_structure_detail.belongsTo(salary_component, { as: "component", foreignKey: "component_id"});
  salary_component.hasMany(salary_structure_detail, { as: "salary_structure_details", foreignKey: "component_id"});
  employee_salary.belongsTo(salary_structure, { as: "structure", foreignKey: "structure_id"});
  salary_structure.hasMany(employee_salary, { as: "employee_salaries", foreignKey: "structure_id"});
  salary_structure_detail.belongsTo(salary_structure, { as: "structure", foreignKey: "structure_id"});
  salary_structure.hasMany(salary_structure_detail, { as: "salary_structure_details", foreignKey: "structure_id"});
  notification.belongsTo(user, { as: "user", foreignKey: "user_id"});
  user.hasMany(notification, { as: "notifications", foreignKey: "user_id"});
  refresh_token.belongsTo(user, { as: "user", foreignKey: "user_id"});
  user.hasMany(refresh_token, { as: "refresh_tokens", foreignKey: "user_id"});
  employee_schedule.belongsTo(work_schedule, { as: "schedule", foreignKey: "schedule_id"});
  work_schedule.hasMany(employee_schedule, { as: "employee_schedules", foreignKey: "schedule_id"});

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

export const db = initModels(connect);