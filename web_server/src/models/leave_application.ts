import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
import type { leave_application_approver, leave_application_approverId } from './leave_application_approver';
import type { leave_type, leave_typeId } from './leave_type';

export interface leave_applicationAttributes {
  application_id: number;
  employee_id?: number;
  leave_type_id?: number;
  start_date: string;
  end_date: string;
  days_count: number;
  reason: string;
  status?: 'Pending' | 'Approved' | 'Rejected' | 'Cancelled';
  approved_by?: number;
  approved_at?: Date;
  rejection_reason?: string;
  emergency_contact?: string;
  created_at?: Date;
  updated_at?: Date;
  first_day_period: 'full-day' | 'morning' | 'afternoon';
  last_day_period: 'full-day' | 'morning' | 'afternoon';
  attachment?: string;
  replacement_person_id?: number;
}

export type leave_applicationPk = "application_id";
export type leave_applicationId = leave_application[leave_applicationPk];
export type leave_applicationOptionalAttributes = "application_id" | "employee_id" | "leave_type_id" | "days_count" | "status" | "approved_by" | "approved_at" | "rejection_reason" | "emergency_contact" | "created_at" | "updated_at" | "first_day_period" | "last_day_period" | "attachment" | "replacement_person_id";
export type leave_applicationCreationAttributes = Optional<leave_applicationAttributes, leave_applicationOptionalAttributes>;

export class leave_application extends Model<leave_applicationAttributes, leave_applicationCreationAttributes> implements leave_applicationAttributes {
  application_id!: number;
  employee_id?: number;
  leave_type_id?: number;
  start_date!: string;
  end_date!: string;
  days_count!: number;
  reason!: string;
  status?: 'Pending' | 'Approved' | 'Rejected' | 'Cancelled';
  approved_by?: number;
  approved_at?: Date;
  rejection_reason?: string;
  emergency_contact?: string;
  created_at?: Date;
  updated_at?: Date;
  first_day_period!: 'full-day' | 'morning' | 'afternoon';
  last_day_period!: 'full-day' | 'morning' | 'afternoon';
  attachment?: string;
  replacement_person_id?: number;

  // leave_application belongsTo employee via replacement_person_id
  replacement_person!: employee;
  getReplacement_person!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setReplacement_person!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createReplacement_person!: Sequelize.BelongsToCreateAssociationMixin<employee>;
  // leave_application belongsTo employee via employee_id
  employee!: employee;
  getEmployee!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setEmployee!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createEmployee!: Sequelize.BelongsToCreateAssociationMixin<employee>;
  // leave_application belongsTo employee via approved_by
  approved_by_employee!: employee;
  getApproved_by_employee!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setApproved_by_employee!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createApproved_by_employee!: Sequelize.BelongsToCreateAssociationMixin<employee>;
  // leave_application hasMany leave_application_approver via application_id
  leave_application_approvers!: leave_application_approver[];
  getLeave_application_approvers!: Sequelize.HasManyGetAssociationsMixin<leave_application_approver>;
  setLeave_application_approvers!: Sequelize.HasManySetAssociationsMixin<leave_application_approver, leave_application_approverId>;
  addLeave_application_approver!: Sequelize.HasManyAddAssociationMixin<leave_application_approver, leave_application_approverId>;
  addLeave_application_approvers!: Sequelize.HasManyAddAssociationsMixin<leave_application_approver, leave_application_approverId>;
  createLeave_application_approver!: Sequelize.HasManyCreateAssociationMixin<leave_application_approver>;
  removeLeave_application_approver!: Sequelize.HasManyRemoveAssociationMixin<leave_application_approver, leave_application_approverId>;
  removeLeave_application_approvers!: Sequelize.HasManyRemoveAssociationsMixin<leave_application_approver, leave_application_approverId>;
  hasLeave_application_approver!: Sequelize.HasManyHasAssociationMixin<leave_application_approver, leave_application_approverId>;
  hasLeave_application_approvers!: Sequelize.HasManyHasAssociationsMixin<leave_application_approver, leave_application_approverId>;
  countLeave_application_approvers!: Sequelize.HasManyCountAssociationsMixin;
  // leave_application belongsTo leave_type via leave_type_id
  leave_type!: leave_type;
  getLeave_type!: Sequelize.BelongsToGetAssociationMixin<leave_type>;
  setLeave_type!: Sequelize.BelongsToSetAssociationMixin<leave_type, leave_typeId>;
  createLeave_type!: Sequelize.BelongsToCreateAssociationMixin<leave_type>;

  static initModel(sequelize: Sequelize.Sequelize): typeof leave_application {
    return leave_application.init({
    application_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    employee_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'employee',
        key: 'employee_id'
      }
    },
    leave_type_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'leave_type',
        key: 'leave_type_id'
      }
    },
    start_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    end_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    days_count: {
      type: DataTypes.DECIMAL(5,1),
      allowNull: false,
      defaultValue: 0.0,
      comment: "Automatically calculated based on periods and dates"
    },
    reason: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('Pending','Approved','Rejected','Cancelled'),
      allowNull: true,
      defaultValue: "Pending"
    },
    approved_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'employee',
        key: 'employee_id'
      }
    },
    approved_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    rejection_reason: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    emergency_contact: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    first_day_period: {
      type: DataTypes.ENUM('full-day','morning','afternoon'),
      allowNull: false,
      defaultValue: "full-day",
      comment: "full-day: 08:00-17:00, morning: 08:00-12:00, afternoon: 13:00-17:00"
    },
    last_day_period: {
      type: DataTypes.ENUM('full-day','morning','afternoon'),
      allowNull: false,
      defaultValue: "full-day",
      comment: "full-day: 08:00-17:00, morning: 08:00-12:00, afternoon: 13:00-17:00"
    },
    attachment: {
      type: DataTypes.STRING(255),
      allowNull: true,
      comment: "Path to attached file"
    },
    replacement_person_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'employee',
        key: 'employee_id'
      }
    }
  }, {
    sequelize,
    tableName: 'leave_application',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "application_id" },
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
        name: "leave_type_id",
        using: "BTREE",
        fields: [
          { name: "leave_type_id" },
        ]
      },
      {
        name: "approved_by",
        using: "BTREE",
        fields: [
          { name: "approved_by" },
        ]
      },
      {
        name: "fk_leave_application_replacement",
        using: "BTREE",
        fields: [
          { name: "replacement_person_id" },
        ]
      },
    ]
  });
  }
}
