import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
import type { work_schedule, work_scheduleId } from './work_schedule';

export interface employee_scheduleAttributes {
  employee_schedule_id: number;
  employee_id?: number;
  schedule_id?: number;
  effective_date: string;
  end_date?: string;
  created_at?: Date;
  updated_at?: Date;
}

export type employee_schedulePk = "employee_schedule_id";
export type employee_scheduleId = employee_schedule[employee_schedulePk];
export type employee_scheduleOptionalAttributes = "employee_schedule_id" | "employee_id" | "schedule_id" | "end_date" | "created_at" | "updated_at";
export type employee_scheduleCreationAttributes = Optional<employee_scheduleAttributes, employee_scheduleOptionalAttributes>;

export class employee_schedule extends Model<employee_scheduleAttributes, employee_scheduleCreationAttributes> implements employee_scheduleAttributes {
  employee_schedule_id!: number;
  employee_id?: number;
  schedule_id?: number;
  effective_date!: string;
  end_date?: string;
  created_at?: Date;
  updated_at?: Date;

  // employee_schedule belongsTo employee via employee_id
  employee!: employee;
  getEmployee!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setEmployee!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createEmployee!: Sequelize.BelongsToCreateAssociationMixin<employee>;
  // employee_schedule belongsTo work_schedule via schedule_id
  schedule!: work_schedule;
  getSchedule!: Sequelize.BelongsToGetAssociationMixin<work_schedule>;
  setSchedule!: Sequelize.BelongsToSetAssociationMixin<work_schedule, work_scheduleId>;
  createSchedule!: Sequelize.BelongsToCreateAssociationMixin<work_schedule>;

  static initModel(sequelize: Sequelize.Sequelize): typeof employee_schedule {
    return employee_schedule.init({
    employee_schedule_id: {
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
    schedule_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'work_schedule',
        key: 'schedule_id'
      }
    },
    effective_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    end_date: {
      type: DataTypes.DATEONLY,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'employee_schedule',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "employee_schedule_id" },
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
        name: "schedule_id",
        using: "BTREE",
        fields: [
          { name: "schedule_id" },
        ]
      },
    ]
  });
  }
}
