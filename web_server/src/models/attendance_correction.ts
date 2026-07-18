import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { attendance_record, attendance_recordId } from './attendance_record';
import type { employee, employeeId } from './employee';

export interface attendance_correctionAttributes {
  correction_id: number;
  record_id?: number;
  employee_id?: number;
  request_date: Date;
  current_clock_in?: Date;
  current_clock_out?: Date;
  requested_clock_in?: Date;
  requested_clock_out?: Date;
  reason: string;
  status?: 'Pending' | 'Approved' | 'Rejected';
  approved_by?: number;
  approved_at?: Date;
  rejection_reason?: string;
  created_at?: Date;
  updated_at?: Date;
  is_deleted?: number;
}

export type attendance_correctionPk = "correction_id";
export type attendance_correctionId = attendance_correction[attendance_correctionPk];
export type attendance_correctionOptionalAttributes = "correction_id" | "record_id" | "employee_id" | "current_clock_in" | "current_clock_out" | "requested_clock_in" | "requested_clock_out" | "status" | "approved_by" | "approved_at" | "rejection_reason" | "created_at" | "updated_at" | "is_deleted";
export type attendance_correctionCreationAttributes = Optional<attendance_correctionAttributes, attendance_correctionOptionalAttributes>;

export class attendance_correction extends Model<attendance_correctionAttributes, attendance_correctionCreationAttributes> implements attendance_correctionAttributes {
  correction_id!: number;
  record_id?: number;
  employee_id?: number;
  request_date!: Date;
  current_clock_in?: Date;
  current_clock_out?: Date;
  requested_clock_in?: Date;
  requested_clock_out?: Date;
  reason!: string;
  status?: 'Pending' | 'Approved' | 'Rejected';
  approved_by?: number;
  approved_at?: Date;
  rejection_reason?: string;
  created_at?: Date;
  updated_at?: Date;
  is_deleted?: number;

  // attendance_correction belongsTo attendance_record via record_id
  record!: attendance_record;
  getRecord!: Sequelize.BelongsToGetAssociationMixin<attendance_record>;
  setRecord!: Sequelize.BelongsToSetAssociationMixin<attendance_record, attendance_recordId>;
  createRecord!: Sequelize.BelongsToCreateAssociationMixin<attendance_record>;
  // attendance_correction belongsTo employee via employee_id
  employee!: employee;
  getEmployee!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setEmployee!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createEmployee!: Sequelize.BelongsToCreateAssociationMixin<employee>;
  // attendance_correction belongsTo employee via approved_by
  approved_by_employee!: employee;
  getApproved_by_employee!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setApproved_by_employee!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createApproved_by_employee!: Sequelize.BelongsToCreateAssociationMixin<employee>;

  static initModel(sequelize: Sequelize.Sequelize): typeof attendance_correction {
    return attendance_correction.init({
    correction_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    record_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'attendance_record',
        key: 'record_id'
      }
    },
    employee_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'employee',
        key: 'employee_id'
      }
    },
    request_date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    current_clock_in: {
      type: DataTypes.DATE,
      allowNull: true
    },
    current_clock_out: {
      type: DataTypes.DATE,
      allowNull: true
    },
    requested_clock_in: {
      type: DataTypes.DATE,
      allowNull: true
    },
    requested_clock_out: {
      type: DataTypes.DATE,
      allowNull: true
    },
    reason: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('Pending','Approved','Rejected'),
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
    is_deleted: {
      type: DataTypes.BOOLEAN,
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
