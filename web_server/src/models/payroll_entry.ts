import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
import type { payroll_entry_detail, payroll_entry_detailId } from './payroll_entry_detail';
import type { payroll_period, payroll_periodId } from './payroll_period';

export interface payroll_entryAttributes {
  entry_id: number;
  period_id?: number;
  employee_id?: number;
  total_earnings: number;
  total_deductions: number;
  net_pay: number;
  payment_method?: 'Bank Transfer' | 'Cash' | 'Cheque';
  status?: 'Pending' | 'Paid' | 'Cancelled';
  notes?: string;
  created_at?: Date;
  updated_at?: Date;
}

export type payroll_entryPk = "entry_id";
export type payroll_entryId = payroll_entry[payroll_entryPk];
export type payroll_entryOptionalAttributes = "entry_id" | "period_id" | "employee_id" | "payment_method" | "status" | "notes" | "created_at" | "updated_at";
export type payroll_entryCreationAttributes = Optional<payroll_entryAttributes, payroll_entryOptionalAttributes>;

export class payroll_entry extends Model<payroll_entryAttributes, payroll_entryCreationAttributes> implements payroll_entryAttributes {
  entry_id!: number;
  period_id?: number;
  employee_id?: number;
  total_earnings!: number;
  total_deductions!: number;
  net_pay!: number;
  payment_method?: 'Bank Transfer' | 'Cash' | 'Cheque';
  status?: 'Pending' | 'Paid' | 'Cancelled';
  notes?: string;
  created_at?: Date;
  updated_at?: Date;

  // payroll_entry belongsTo employee via employee_id
  employee!: employee;
  getEmployee!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setEmployee!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createEmployee!: Sequelize.BelongsToCreateAssociationMixin<employee>;
  // payroll_entry hasMany payroll_entry_detail via entry_id
  payroll_entry_details!: payroll_entry_detail[];
  getPayroll_entry_details!: Sequelize.HasManyGetAssociationsMixin<payroll_entry_detail>;
  setPayroll_entry_details!: Sequelize.HasManySetAssociationsMixin<payroll_entry_detail, payroll_entry_detailId>;
  addPayroll_entry_detail!: Sequelize.HasManyAddAssociationMixin<payroll_entry_detail, payroll_entry_detailId>;
  addPayroll_entry_details!: Sequelize.HasManyAddAssociationsMixin<payroll_entry_detail, payroll_entry_detailId>;
  createPayroll_entry_detail!: Sequelize.HasManyCreateAssociationMixin<payroll_entry_detail>;
  removePayroll_entry_detail!: Sequelize.HasManyRemoveAssociationMixin<payroll_entry_detail, payroll_entry_detailId>;
  removePayroll_entry_details!: Sequelize.HasManyRemoveAssociationsMixin<payroll_entry_detail, payroll_entry_detailId>;
  hasPayroll_entry_detail!: Sequelize.HasManyHasAssociationMixin<payroll_entry_detail, payroll_entry_detailId>;
  hasPayroll_entry_details!: Sequelize.HasManyHasAssociationsMixin<payroll_entry_detail, payroll_entry_detailId>;
  countPayroll_entry_details!: Sequelize.HasManyCountAssociationsMixin;
  // payroll_entry belongsTo payroll_period via period_id
  period!: payroll_period;
  getPeriod!: Sequelize.BelongsToGetAssociationMixin<payroll_period>;
  setPeriod!: Sequelize.BelongsToSetAssociationMixin<payroll_period, payroll_periodId>;
  createPeriod!: Sequelize.BelongsToCreateAssociationMixin<payroll_period>;

  static initModel(sequelize: Sequelize.Sequelize): typeof payroll_entry {
    return payroll_entry.init({
    entry_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    period_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'payroll_period',
        key: 'period_id'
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
    total_earnings: {
      type: DataTypes.DECIMAL(12,2),
      allowNull: false
    },
    total_deductions: {
      type: DataTypes.DECIMAL(12,2),
      allowNull: false
    },
    net_pay: {
      type: DataTypes.DECIMAL(12,2),
      allowNull: false
    },
    payment_method: {
      type: DataTypes.ENUM('Bank Transfer','Cash','Cheque'),
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('Pending','Paid','Cancelled'),
      allowNull: true,
      defaultValue: "Pending"
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'payroll_entry',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "entry_id" },
        ]
      },
      {
        name: "period_id",
        using: "BTREE",
        fields: [
          { name: "period_id" },
        ]
      },
      {
        name: "employee_id",
        using: "BTREE",
        fields: [
          { name: "employee_id" },
        ]
      },
    ]
  });
  }
}
