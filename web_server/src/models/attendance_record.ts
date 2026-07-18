import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { attendance_correction, attendance_correctionId } from './attendance_correction';
import type { employee, employeeId } from './employee';

export interface attendance_recordAttributes {
  record_id: number;
  employee_id?: number;
  date: string;
  clock_in?: Date;
  clock_out?: Date;
  status?: 'Present' | 'Absent' | 'Late' | 'Half Day' | 'On Leave';
  total_worked_hours?: number;
  late_minutes?: number;
  early_departure_minutes?: number;
  overtime_hours?: number;
  notes?: string;
  approved_by?: number;
  approved_at?: Date;
  created_at?: Date;
  updated_at?: Date;
  is_deleted?: number;
}

export type attendance_recordPk = "record_id";
export type attendance_recordId = attendance_record[attendance_recordPk];
export type attendance_recordOptionalAttributes = "record_id" | "employee_id" | "clock_in" | "clock_out" | "status" | "total_worked_hours" | "late_minutes" | "early_departure_minutes" | "overtime_hours" | "notes" | "approved_by" | "approved_at" | "created_at" | "updated_at" | "is_deleted";
export type attendance_recordCreationAttributes = Optional<attendance_recordAttributes, attendance_recordOptionalAttributes>;

export class attendance_record extends Model<attendance_recordAttributes, attendance_recordCreationAttributes> implements attendance_recordAttributes {
  record_id!: number;
  employee_id?: number;
  date!: string;
  clock_in?: Date;
  clock_out?: Date;
  status?: 'Present' | 'Absent' | 'Late' | 'Half Day' | 'On Leave';
  total_worked_hours?: number;
  late_minutes?: number;
  early_departure_minutes?: number;
  overtime_hours?: number;
  notes?: string;
  approved_by?: number;
  approved_at?: Date;
  created_at?: Date;
  updated_at?: Date;
  is_deleted?: number;

  // attendance_record hasMany attendance_correction via record_id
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
  // attendance_record belongsTo employee via employee_id
  employee!: employee;
  getEmployee!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setEmployee!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createEmployee!: Sequelize.BelongsToCreateAssociationMixin<employee>;
  // attendance_record belongsTo employee via approved_by
  approved_by_employee!: employee;
  getApproved_by_employee!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setApproved_by_employee!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createApproved_by_employee!: Sequelize.BelongsToCreateAssociationMixin<employee>;

  static initModel(sequelize: Sequelize.Sequelize): typeof attendance_record {
    return attendance_record.init({
    record_id: {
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
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    clock_in: {
      type: DataTypes.DATE,
      allowNull: true
    },
    clock_out: {
      type: DataTypes.DATE,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('Present','Absent','Late','Half Day','On Leave'),
      allowNull: true,
      defaultValue: "Absent"
    },
    total_worked_hours: {
      type: DataTypes.DECIMAL(5,2),
      allowNull: true
    },
    late_minutes: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    early_departure_minutes: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    overtime_hours: {
      type: DataTypes.DECIMAL(5,2),
      allowNull: true,
      defaultValue: 0.00
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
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
    is_deleted: {
      type: DataTypes.BOOLEAN,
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
