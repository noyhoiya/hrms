import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { employee_leave_balance, employee_leave_balanceId } from './employee_leave_balance';
import type { leave_application, leave_applicationId } from './leave_application';
import type { leave_approver, leave_approverId } from './leave_approver';

export interface leave_typeAttributes {
  leave_type_id: number;
  leave_type_name: string;
  description?: string;
  is_paid?: number;
  requires_approval?: number;
  max_days_per_year?: number;
  carry_forward_days?: number;
  carry_forward_expiry_months?: number;
  gender_restriction?: 'None' | 'Male' | 'Female';
  created_at?: Date;
  updated_at?: Date;
}

export type leave_typePk = "leave_type_id";
export type leave_typeId = leave_type[leave_typePk];
export type leave_typeOptionalAttributes = "leave_type_id" | "description" | "is_paid" | "requires_approval" | "max_days_per_year" | "carry_forward_days" | "carry_forward_expiry_months" | "gender_restriction" | "created_at" | "updated_at";
export type leave_typeCreationAttributes = Optional<leave_typeAttributes, leave_typeOptionalAttributes>;

export class leave_type extends Model<leave_typeAttributes, leave_typeCreationAttributes> implements leave_typeAttributes {
  leave_type_id!: number;
  leave_type_name!: string;
  description?: string;
  is_paid?: number;
  requires_approval?: number;
  max_days_per_year?: number;
  carry_forward_days?: number;
  carry_forward_expiry_months?: number;
  gender_restriction?: 'None' | 'Male' | 'Female';
  created_at?: Date;
  updated_at?: Date;

  // leave_type hasMany employee_leave_balance via leave_type_id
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
  // leave_type hasMany leave_application via leave_type_id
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
  // leave_type hasMany leave_approver via leave_type_id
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

  static initModel(sequelize: Sequelize.Sequelize): typeof leave_type {
    return leave_type.init({
    leave_type_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    leave_type_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    is_paid: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 1
    },
    requires_approval: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 1
    },
    max_days_per_year: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    carry_forward_days: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    carry_forward_expiry_months: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 12
    },
    gender_restriction: {
      type: DataTypes.ENUM('None','Male','Female'),
      allowNull: true,
      defaultValue: "None"
    }
  }, {
    sequelize,
    tableName: 'leave_type',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "leave_type_id" },
        ]
      },
    ]
  });
  }
}
