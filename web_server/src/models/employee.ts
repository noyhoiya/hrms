import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { attendance_config, attendance_configId } from './attendance_config';
import type { attendance_correction, attendance_correctionId } from './attendance_correction';
import type { attendance_record, attendance_recordId } from './attendance_record';
import type { company, companyId } from './company';
import type { department, departmentId } from './department';
import type { employee_leave_balance, employee_leave_balanceId } from './employee_leave_balance';
import type { employee_salary, employee_salaryId } from './employee_salary';
import type { employee_schedule, employee_scheduleId } from './employee_schedule';
import type { leave_application, leave_applicationId } from './leave_application';
import type { leave_approver, leave_approverId } from './leave_approver';
import type { notifications, notificationsId } from './notifications';
import type { payroll_entry, payroll_entryId } from './payroll_entry';
import type { performance_review, performance_reviewId } from './performance_review';
import type { position, positionId } from './position';
import type { user, userCreationAttributes, userId } from './user';

export interface employeeAttributes {
  employee_id: number;
  employee_code?: string;
  first_name: string;
  last_name: string;
  gender?: 'Male' | 'Female' | 'Other';
  date_of_birth?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
  hire_date: string;
  position_id?: number;
  department_id?: number;
  manager_id?: number;
  employment_type?: 'Full-time' | 'Part-time' | 'Contract' | 'Temporary';
  status?: 'Active' | 'Inactive' | 'Suspended' | 'Terminated';
  profile_picture?: string;
  created_at?: Date;
  updated_at?: Date;
  company_id: number;
}

export type employeePk = "employee_id";
export type employeeId = employee[employeePk];
export type employeeOptionalAttributes = "employee_id" | "employee_code" | "gender" | "date_of_birth" | "email" | "phone" | "address" | "city" | "state" | "postal_code" | "country" | "position_id" | "department_id" | "manager_id" | "employment_type" | "status" | "profile_picture" | "created_at" | "updated_at";
export type employeeCreationAttributes = Optional<employeeAttributes, employeeOptionalAttributes>;

export class employee extends Model<employeeAttributes, employeeCreationAttributes> implements employeeAttributes {
  employee_id!: number;
  employee_code?: string;
  first_name!: string;
  last_name!: string;
  gender?: 'Male' | 'Female' | 'Other';
  date_of_birth?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
  hire_date!: string;
  position_id?: number;
  department_id?: number;
  manager_id?: number;
  employment_type?: 'Full-time' | 'Part-time' | 'Contract' | 'Temporary';
  status?: 'Active' | 'Inactive' | 'Suspended' | 'Terminated';
  profile_picture?: string;
  created_at?: Date;
  updated_at?: Date;
  company_id!: number;

  // employee belongsTo company via company_id
  company!: company;
  getCompany!: Sequelize.BelongsToGetAssociationMixin<company>;
  setCompany!: Sequelize.BelongsToSetAssociationMixin<company, companyId>;
  createCompany!: Sequelize.BelongsToCreateAssociationMixin<company>;
  // employee belongsTo department via department_id
  department_department!: department;
  getDepartment_department!: Sequelize.BelongsToGetAssociationMixin<department>;
  setDepartment_department!: Sequelize.BelongsToSetAssociationMixin<department, departmentId>;
  createDepartment_department!: Sequelize.BelongsToCreateAssociationMixin<department>;
  // employee hasMany attendance_config via employee_id
  attendance_configs!: attendance_config[];
  getAttendance_configs!: Sequelize.HasManyGetAssociationsMixin<attendance_config>;
  setAttendance_configs!: Sequelize.HasManySetAssociationsMixin<attendance_config, attendance_configId>;
  addAttendance_config!: Sequelize.HasManyAddAssociationMixin<attendance_config, attendance_configId>;
  addAttendance_configs!: Sequelize.HasManyAddAssociationsMixin<attendance_config, attendance_configId>;
  createAttendance_config!: Sequelize.HasManyCreateAssociationMixin<attendance_config>;
  removeAttendance_config!: Sequelize.HasManyRemoveAssociationMixin<attendance_config, attendance_configId>;
  removeAttendance_configs!: Sequelize.HasManyRemoveAssociationsMixin<attendance_config, attendance_configId>;
  hasAttendance_config!: Sequelize.HasManyHasAssociationMixin<attendance_config, attendance_configId>;
  hasAttendance_configs!: Sequelize.HasManyHasAssociationsMixin<attendance_config, attendance_configId>;
  countAttendance_configs!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany attendance_correction via employee_id
  attendance_corrections!: attendance_correction[];
  getAttendance_corrections!: Sequelize.HasManyGetAssociationsMixin<attendance_correction>;
  setAttendance_corrections!: Sequelize.HasManySetAssociationsMixin<attendance_correction, attendance_correctionId>;
  addAttendance_correction!: Sequelize.HasManyAddAssociationMixin<attendance_correction, attendance_correctionId>;
  addAttendance_corrections!: Sequelize.HasManyAddAssociationsMixin<attendance_correction, attendance_correctionId>;
  createAttendance_correction!: Sequelize.HasManyCreateAssociationMixin<attendance_correction>;
  removeAttendance_correction!: Sequelize.HasManyRemoveAssociationMixin<attendance_correction, attendance_correctionId>;
  removeAttendance_corrections!: Sequelize.HasManyRemoveAssociationsMixin<attendance_correction, attendance_correctionId>;
  hasAttendance_correction!: Sequelize.HasManyHasAssociationMixin<attendance_correction, attendance_correctionId>;
  hasAttendance_corrections!: Sequelize.HasManyHasAssociationsMixin<attendance_correction, attendance_correctionId>;
  countAttendance_corrections!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany attendance_correction via approved_by
  approved_by_attendance_corrections!: attendance_correction[];
  getApproved_by_attendance_corrections!: Sequelize.HasManyGetAssociationsMixin<attendance_correction>;
  setApproved_by_attendance_corrections!: Sequelize.HasManySetAssociationsMixin<attendance_correction, attendance_correctionId>;
  addApproved_by_attendance_correction!: Sequelize.HasManyAddAssociationMixin<attendance_correction, attendance_correctionId>;
  addApproved_by_attendance_corrections!: Sequelize.HasManyAddAssociationsMixin<attendance_correction, attendance_correctionId>;
  createApproved_by_attendance_correction!: Sequelize.HasManyCreateAssociationMixin<attendance_correction>;
  removeApproved_by_attendance_correction!: Sequelize.HasManyRemoveAssociationMixin<attendance_correction, attendance_correctionId>;
  removeApproved_by_attendance_corrections!: Sequelize.HasManyRemoveAssociationsMixin<attendance_correction, attendance_correctionId>;
  hasApproved_by_attendance_correction!: Sequelize.HasManyHasAssociationMixin<attendance_correction, attendance_correctionId>;
  hasApproved_by_attendance_corrections!: Sequelize.HasManyHasAssociationsMixin<attendance_correction, attendance_correctionId>;
  countApproved_by_attendance_corrections!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany attendance_record via employee_id
  attendance_records!: attendance_record[];
  getAttendance_records!: Sequelize.HasManyGetAssociationsMixin<attendance_record>;
  setAttendance_records!: Sequelize.HasManySetAssociationsMixin<attendance_record, attendance_recordId>;
  addAttendance_record!: Sequelize.HasManyAddAssociationMixin<attendance_record, attendance_recordId>;
  addAttendance_records!: Sequelize.HasManyAddAssociationsMixin<attendance_record, attendance_recordId>;
  createAttendance_record!: Sequelize.HasManyCreateAssociationMixin<attendance_record>;
  removeAttendance_record!: Sequelize.HasManyRemoveAssociationMixin<attendance_record, attendance_recordId>;
  removeAttendance_records!: Sequelize.HasManyRemoveAssociationsMixin<attendance_record, attendance_recordId>;
  hasAttendance_record!: Sequelize.HasManyHasAssociationMixin<attendance_record, attendance_recordId>;
  hasAttendance_records!: Sequelize.HasManyHasAssociationsMixin<attendance_record, attendance_recordId>;
  countAttendance_records!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany attendance_record via approved_by
  approved_by_attendance_records!: attendance_record[];
  getApproved_by_attendance_records!: Sequelize.HasManyGetAssociationsMixin<attendance_record>;
  setApproved_by_attendance_records!: Sequelize.HasManySetAssociationsMixin<attendance_record, attendance_recordId>;
  addApproved_by_attendance_record!: Sequelize.HasManyAddAssociationMixin<attendance_record, attendance_recordId>;
  addApproved_by_attendance_records!: Sequelize.HasManyAddAssociationsMixin<attendance_record, attendance_recordId>;
  createApproved_by_attendance_record!: Sequelize.HasManyCreateAssociationMixin<attendance_record>;
  removeApproved_by_attendance_record!: Sequelize.HasManyRemoveAssociationMixin<attendance_record, attendance_recordId>;
  removeApproved_by_attendance_records!: Sequelize.HasManyRemoveAssociationsMixin<attendance_record, attendance_recordId>;
  hasApproved_by_attendance_record!: Sequelize.HasManyHasAssociationMixin<attendance_record, attendance_recordId>;
  hasApproved_by_attendance_records!: Sequelize.HasManyHasAssociationsMixin<attendance_record, attendance_recordId>;
  countApproved_by_attendance_records!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany department via manager_id
  departments!: department[];
  getDepartments!: Sequelize.HasManyGetAssociationsMixin<department>;
  setDepartments!: Sequelize.HasManySetAssociationsMixin<department, departmentId>;
  addDepartment!: Sequelize.HasManyAddAssociationMixin<department, departmentId>;
  addDepartments!: Sequelize.HasManyAddAssociationsMixin<department, departmentId>;
  createDepartment!: Sequelize.HasManyCreateAssociationMixin<department>;
  removeDepartment!: Sequelize.HasManyRemoveAssociationMixin<department, departmentId>;
  removeDepartments!: Sequelize.HasManyRemoveAssociationsMixin<department, departmentId>;
  hasDepartment!: Sequelize.HasManyHasAssociationMixin<department, departmentId>;
  hasDepartments!: Sequelize.HasManyHasAssociationsMixin<department, departmentId>;
  countDepartments!: Sequelize.HasManyCountAssociationsMixin;
  // employee belongsTo employee via manager_id
  manager!: employee;
  getManager!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setManager!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createManager!: Sequelize.BelongsToCreateAssociationMixin<employee>;
  // employee hasMany employee_leave_balance via employee_id
  employee_leave_balances!: employee_leave_balance[];
  getEmployee_leave_balances!: Sequelize.HasManyGetAssociationsMixin<employee_leave_balance>;
  setEmployee_leave_balances!: Sequelize.HasManySetAssociationsMixin<employee_leave_balance, employee_leave_balanceId>;
  addEmployee_leave_balance!: Sequelize.HasManyAddAssociationMixin<employee_leave_balance, employee_leave_balanceId>;
  addEmployee_leave_balances!: Sequelize.HasManyAddAssociationsMixin<employee_leave_balance, employee_leave_balanceId>;
  createEmployee_leave_balance!: Sequelize.HasManyCreateAssociationMixin<employee_leave_balance>;
  removeEmployee_leave_balance!: Sequelize.HasManyRemoveAssociationMixin<employee_leave_balance, employee_leave_balanceId>;
  removeEmployee_leave_balances!: Sequelize.HasManyRemoveAssociationsMixin<employee_leave_balance, employee_leave_balanceId>;
  hasEmployee_leave_balance!: Sequelize.HasManyHasAssociationMixin<employee_leave_balance, employee_leave_balanceId>;
  hasEmployee_leave_balances!: Sequelize.HasManyHasAssociationsMixin<employee_leave_balance, employee_leave_balanceId>;
  countEmployee_leave_balances!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany employee_salary via employee_id
  employee_salaries!: employee_salary[];
  getEmployee_salaries!: Sequelize.HasManyGetAssociationsMixin<employee_salary>;
  setEmployee_salaries!: Sequelize.HasManySetAssociationsMixin<employee_salary, employee_salaryId>;
  addEmployee_salary!: Sequelize.HasManyAddAssociationMixin<employee_salary, employee_salaryId>;
  addEmployee_salaries!: Sequelize.HasManyAddAssociationsMixin<employee_salary, employee_salaryId>;
  createEmployee_salary!: Sequelize.HasManyCreateAssociationMixin<employee_salary>;
  removeEmployee_salary!: Sequelize.HasManyRemoveAssociationMixin<employee_salary, employee_salaryId>;
  removeEmployee_salaries!: Sequelize.HasManyRemoveAssociationsMixin<employee_salary, employee_salaryId>;
  hasEmployee_salary!: Sequelize.HasManyHasAssociationMixin<employee_salary, employee_salaryId>;
  hasEmployee_salaries!: Sequelize.HasManyHasAssociationsMixin<employee_salary, employee_salaryId>;
  countEmployee_salaries!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany employee_schedule via employee_id
  employee_schedules!: employee_schedule[];
  getEmployee_schedules!: Sequelize.HasManyGetAssociationsMixin<employee_schedule>;
  setEmployee_schedules!: Sequelize.HasManySetAssociationsMixin<employee_schedule, employee_scheduleId>;
  addEmployee_schedule!: Sequelize.HasManyAddAssociationMixin<employee_schedule, employee_scheduleId>;
  addEmployee_schedules!: Sequelize.HasManyAddAssociationsMixin<employee_schedule, employee_scheduleId>;
  createEmployee_schedule!: Sequelize.HasManyCreateAssociationMixin<employee_schedule>;
  removeEmployee_schedule!: Sequelize.HasManyRemoveAssociationMixin<employee_schedule, employee_scheduleId>;
  removeEmployee_schedules!: Sequelize.HasManyRemoveAssociationsMixin<employee_schedule, employee_scheduleId>;
  hasEmployee_schedule!: Sequelize.HasManyHasAssociationMixin<employee_schedule, employee_scheduleId>;
  hasEmployee_schedules!: Sequelize.HasManyHasAssociationsMixin<employee_schedule, employee_scheduleId>;
  countEmployee_schedules!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany leave_application via replacement_person_id
  leave_applications!: leave_application[];
  getLeave_applications!: Sequelize.HasManyGetAssociationsMixin<leave_application>;
  setLeave_applications!: Sequelize.HasManySetAssociationsMixin<leave_application, leave_applicationId>;
  addLeave_application!: Sequelize.HasManyAddAssociationMixin<leave_application, leave_applicationId>;
  addLeave_applications!: Sequelize.HasManyAddAssociationsMixin<leave_application, leave_applicationId>;
  createLeave_application!: Sequelize.HasManyCreateAssociationMixin<leave_application>;
  removeLeave_application!: Sequelize.HasManyRemoveAssociationMixin<leave_application, leave_applicationId>;
  removeLeave_applications!: Sequelize.HasManyRemoveAssociationsMixin<leave_application, leave_applicationId>;
  hasLeave_application!: Sequelize.HasManyHasAssociationMixin<leave_application, leave_applicationId>;
  hasLeave_applications!: Sequelize.HasManyHasAssociationsMixin<leave_application, leave_applicationId>;
  countLeave_applications!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany leave_application via employee_id
  employee_leave_applications!: leave_application[];
  getEmployee_leave_applications!: Sequelize.HasManyGetAssociationsMixin<leave_application>;
  setEmployee_leave_applications!: Sequelize.HasManySetAssociationsMixin<leave_application, leave_applicationId>;
  addEmployee_leave_application!: Sequelize.HasManyAddAssociationMixin<leave_application, leave_applicationId>;
  addEmployee_leave_applications!: Sequelize.HasManyAddAssociationsMixin<leave_application, leave_applicationId>;
  createEmployee_leave_application!: Sequelize.HasManyCreateAssociationMixin<leave_application>;
  removeEmployee_leave_application!: Sequelize.HasManyRemoveAssociationMixin<leave_application, leave_applicationId>;
  removeEmployee_leave_applications!: Sequelize.HasManyRemoveAssociationsMixin<leave_application, leave_applicationId>;
  hasEmployee_leave_application!: Sequelize.HasManyHasAssociationMixin<leave_application, leave_applicationId>;
  hasEmployee_leave_applications!: Sequelize.HasManyHasAssociationsMixin<leave_application, leave_applicationId>;
  countEmployee_leave_applications!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany leave_application via approved_by
  approved_by_leave_applications!: leave_application[];
  getApproved_by_leave_applications!: Sequelize.HasManyGetAssociationsMixin<leave_application>;
  setApproved_by_leave_applications!: Sequelize.HasManySetAssociationsMixin<leave_application, leave_applicationId>;
  addApproved_by_leave_application!: Sequelize.HasManyAddAssociationMixin<leave_application, leave_applicationId>;
  addApproved_by_leave_applications!: Sequelize.HasManyAddAssociationsMixin<leave_application, leave_applicationId>;
  createApproved_by_leave_application!: Sequelize.HasManyCreateAssociationMixin<leave_application>;
  removeApproved_by_leave_application!: Sequelize.HasManyRemoveAssociationMixin<leave_application, leave_applicationId>;
  removeApproved_by_leave_applications!: Sequelize.HasManyRemoveAssociationsMixin<leave_application, leave_applicationId>;
  hasApproved_by_leave_application!: Sequelize.HasManyHasAssociationMixin<leave_application, leave_applicationId>;
  hasApproved_by_leave_applications!: Sequelize.HasManyHasAssociationsMixin<leave_application, leave_applicationId>;
  countApproved_by_leave_applications!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany leave_approver via employee_id
  leave_approvers!: leave_approver[];
  getLeave_approvers!: Sequelize.HasManyGetAssociationsMixin<leave_approver>;
  setLeave_approvers!: Sequelize.HasManySetAssociationsMixin<leave_approver, leave_approverId>;
  addLeave_approver!: Sequelize.HasManyAddAssociationMixin<leave_approver, leave_approverId>;
  addLeave_approvers!: Sequelize.HasManyAddAssociationsMixin<leave_approver, leave_approverId>;
  createLeave_approver!: Sequelize.HasManyCreateAssociationMixin<leave_approver>;
  removeLeave_approver!: Sequelize.HasManyRemoveAssociationMixin<leave_approver, leave_approverId>;
  removeLeave_approvers!: Sequelize.HasManyRemoveAssociationsMixin<leave_approver, leave_approverId>;
  hasLeave_approver!: Sequelize.HasManyHasAssociationMixin<leave_approver, leave_approverId>;
  hasLeave_approvers!: Sequelize.HasManyHasAssociationsMixin<leave_approver, leave_approverId>;
  countLeave_approvers!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany notifications via recipient_id
  notifications!: notifications[];
  getNotifications!: Sequelize.HasManyGetAssociationsMixin<notifications>;
  setNotifications!: Sequelize.HasManySetAssociationsMixin<notifications, notificationsId>;
  addNotification!: Sequelize.HasManyAddAssociationMixin<notifications, notificationsId>;
  addNotifications!: Sequelize.HasManyAddAssociationsMixin<notifications, notificationsId>;
  createNotification!: Sequelize.HasManyCreateAssociationMixin<notifications>;
  removeNotification!: Sequelize.HasManyRemoveAssociationMixin<notifications, notificationsId>;
  removeNotifications!: Sequelize.HasManyRemoveAssociationsMixin<notifications, notificationsId>;
  hasNotification!: Sequelize.HasManyHasAssociationMixin<notifications, notificationsId>;
  hasNotifications!: Sequelize.HasManyHasAssociationsMixin<notifications, notificationsId>;
  countNotifications!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany payroll_entry via employee_id
  payroll_entries!: payroll_entry[];
  getPayroll_entries!: Sequelize.HasManyGetAssociationsMixin<payroll_entry>;
  setPayroll_entries!: Sequelize.HasManySetAssociationsMixin<payroll_entry, payroll_entryId>;
  addPayroll_entry!: Sequelize.HasManyAddAssociationMixin<payroll_entry, payroll_entryId>;
  addPayroll_entries!: Sequelize.HasManyAddAssociationsMixin<payroll_entry, payroll_entryId>;
  createPayroll_entry!: Sequelize.HasManyCreateAssociationMixin<payroll_entry>;
  removePayroll_entry!: Sequelize.HasManyRemoveAssociationMixin<payroll_entry, payroll_entryId>;
  removePayroll_entries!: Sequelize.HasManyRemoveAssociationsMixin<payroll_entry, payroll_entryId>;
  hasPayroll_entry!: Sequelize.HasManyHasAssociationMixin<payroll_entry, payroll_entryId>;
  hasPayroll_entries!: Sequelize.HasManyHasAssociationsMixin<payroll_entry, payroll_entryId>;
  countPayroll_entries!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany performance_review via employee_id
  performance_reviews!: performance_review[];
  getPerformance_reviews!: Sequelize.HasManyGetAssociationsMixin<performance_review>;
  setPerformance_reviews!: Sequelize.HasManySetAssociationsMixin<performance_review, performance_reviewId>;
  addPerformance_review!: Sequelize.HasManyAddAssociationMixin<performance_review, performance_reviewId>;
  addPerformance_reviews!: Sequelize.HasManyAddAssociationsMixin<performance_review, performance_reviewId>;
  createPerformance_review!: Sequelize.HasManyCreateAssociationMixin<performance_review>;
  removePerformance_review!: Sequelize.HasManyRemoveAssociationMixin<performance_review, performance_reviewId>;
  removePerformance_reviews!: Sequelize.HasManyRemoveAssociationsMixin<performance_review, performance_reviewId>;
  hasPerformance_review!: Sequelize.HasManyHasAssociationMixin<performance_review, performance_reviewId>;
  hasPerformance_reviews!: Sequelize.HasManyHasAssociationsMixin<performance_review, performance_reviewId>;
  countPerformance_reviews!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasMany performance_review via reviewer_id
  reviewer_performance_reviews!: performance_review[];
  getReviewer_performance_reviews!: Sequelize.HasManyGetAssociationsMixin<performance_review>;
  setReviewer_performance_reviews!: Sequelize.HasManySetAssociationsMixin<performance_review, performance_reviewId>;
  addReviewer_performance_review!: Sequelize.HasManyAddAssociationMixin<performance_review, performance_reviewId>;
  addReviewer_performance_reviews!: Sequelize.HasManyAddAssociationsMixin<performance_review, performance_reviewId>;
  createReviewer_performance_review!: Sequelize.HasManyCreateAssociationMixin<performance_review>;
  removeReviewer_performance_review!: Sequelize.HasManyRemoveAssociationMixin<performance_review, performance_reviewId>;
  removeReviewer_performance_reviews!: Sequelize.HasManyRemoveAssociationsMixin<performance_review, performance_reviewId>;
  hasReviewer_performance_review!: Sequelize.HasManyHasAssociationMixin<performance_review, performance_reviewId>;
  hasReviewer_performance_reviews!: Sequelize.HasManyHasAssociationsMixin<performance_review, performance_reviewId>;
  countReviewer_performance_reviews!: Sequelize.HasManyCountAssociationsMixin;
  // employee hasOne user via employee_id
  user!: user;
  getUser!: Sequelize.HasOneGetAssociationMixin<user>;
  setUser!: Sequelize.HasOneSetAssociationMixin<user, userId>;
  createUser!: Sequelize.HasOneCreateAssociationMixin<user>;
  // employee belongsTo position via position_id
  position!: position;
  getPosition!: Sequelize.BelongsToGetAssociationMixin<position>;
  setPosition!: Sequelize.BelongsToSetAssociationMixin<position, positionId>;
  createPosition!: Sequelize.BelongsToCreateAssociationMixin<position>;

  static initModel(sequelize: Sequelize.Sequelize): typeof employee {
    return employee.init({
    employee_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    employee_code: {
      type: DataTypes.STRING(20),
      allowNull: true,
      unique: "employee_code"
    },
    first_name: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    last_name: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    gender: {
      type: DataTypes.ENUM('Male','Female','Other'),
      allowNull: true
    },
    date_of_birth: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: true,
      unique: "email"
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    city: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    state: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    postal_code: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    country: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    hire_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    position_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'position',
        key: 'position_id'
      }
    },
    department_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'department',
        key: 'department_id'
      }
    },
    manager_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'employee',
        key: 'employee_id'
      }
    },
    employment_type: {
      type: DataTypes.ENUM('Full-time','Part-time','Contract','Temporary'),
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('Active','Inactive','Suspended','Terminated'),
      allowNull: true,
      defaultValue: "Active"
    },
    profile_picture: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    company_id: {
      type: DataTypes.INTEGER,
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
