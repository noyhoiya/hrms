import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
import type { leave_type, leave_typeId } from './leave_type';

export interface employee_leave_balanceAttributes {
  balance_id: number;
  employee_id?: number;
  leave_type_id?: number;
  total_days: number;
  used_days?: number;
  remaining_days?: number;
  year: number;
  created_at?: Date;
  updated_at?: Date;
}

export type employee_leave_balancePk = "balance_id";
export type employee_leave_balanceId = employee_leave_balance[employee_leave_balancePk];
export type employee_leave_balanceOptionalAttributes = "balance_id" | "employee_id" | "leave_type_id" | "used_days" | "remaining_days" | "created_at" | "updated_at";
export type employee_leave_balanceCreationAttributes = Optional<employee_leave_balanceAttributes, employee_leave_balanceOptionalAttributes>;

export class employee_leave_balance extends Model<employee_leave_balanceAttributes, employee_leave_balanceCreationAttributes> implements employee_leave_balanceAttributes {
  balance_id!: number;
  employee_id?: number;
  leave_type_id?: number;
  total_days!: number;
  used_days?: number;
  remaining_days?: number;
  year!: number;
  created_at?: Date;
  updated_at?: Date;

  // employee_leave_balance belongsTo employee via employee_id
  employee!: employee;
  getEmployee!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setEmployee!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createEmployee!: Sequelize.BelongsToCreateAssociationMixin<employee>;
  // employee_leave_balance belongsTo leave_type via leave_type_id
  leave_type!: leave_type;
  getLeave_type!: Sequelize.BelongsToGetAssociationMixin<leave_type>;
  setLeave_type!: Sequelize.BelongsToSetAssociationMixin<leave_type, leave_typeId>;
  createLeave_type!: Sequelize.BelongsToCreateAssociationMixin<leave_type>;

  static initModel(sequelize: Sequelize.Sequelize): typeof employee_leave_balance {
    return employee_leave_balance.init({
    balance_id: {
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
    total_days: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    used_days: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    remaining_days: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'employee_leave_balance',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "balance_id" },
        ]
      },
      {
        name: "employee_id",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "employee_id" },
          { name: "leave_type_id" },
          { name: "year" },
        ]
      },
      {
        name: "leave_type_id",
        using: "BTREE",
        fields: [
          { name: "leave_type_id" },
        ]
      },
    ]
  });
  }
}
