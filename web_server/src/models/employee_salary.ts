import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
import type { salary_structure, salary_structureId } from './salary_structure';

export interface employee_salaryAttributes {
  salary_id: number;
  employee_id?: number;
  structure_id?: number;
  basic_salary: number;
  effective_date: string;
  end_date?: string;
  bank_name?: string;
  bank_account?: string;
  account_holder_name?: string;
  tax_id?: string;
  created_at?: Date;
  updated_at?: Date;
}

export type employee_salaryPk = "salary_id";
export type employee_salaryId = employee_salary[employee_salaryPk];
export type employee_salaryOptionalAttributes = "salary_id" | "employee_id" | "structure_id" | "end_date" | "bank_name" | "bank_account" | "account_holder_name" | "tax_id" | "created_at" | "updated_at";
export type employee_salaryCreationAttributes = Optional<employee_salaryAttributes, employee_salaryOptionalAttributes>;

export class employee_salary extends Model<employee_salaryAttributes, employee_salaryCreationAttributes> implements employee_salaryAttributes {
  salary_id!: number;
  employee_id?: number;
  structure_id?: number;
  basic_salary!: number;
  effective_date!: string;
  end_date?: string;
  bank_name?: string;
  bank_account?: string;
  account_holder_name?: string;
  tax_id?: string;
  created_at?: Date;
  updated_at?: Date;

  // employee_salary belongsTo employee via employee_id
  employee!: employee;
  getEmployee!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setEmployee!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createEmployee!: Sequelize.BelongsToCreateAssociationMixin<employee>;
  // employee_salary belongsTo salary_structure via structure_id
  structure!: salary_structure;
  getStructure!: Sequelize.BelongsToGetAssociationMixin<salary_structure>;
  setStructure!: Sequelize.BelongsToSetAssociationMixin<salary_structure, salary_structureId>;
  createStructure!: Sequelize.BelongsToCreateAssociationMixin<salary_structure>;

  static initModel(sequelize: Sequelize.Sequelize): typeof employee_salary {
    return employee_salary.init({
    salary_id: {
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
    structure_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'salary_structure',
        key: 'structure_id'
      }
    },
    basic_salary: {
      type: DataTypes.DECIMAL(12,2),
      allowNull: false
    },
    effective_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    end_date: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    bank_name: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    bank_account: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    account_holder_name: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    tax_id: {
      type: DataTypes.STRING(50),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'employee_salary',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "salary_id" },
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
        name: "structure_id",
        using: "BTREE",
        fields: [
          { name: "structure_id" },
        ]
      },
    ]
  });
  }
}
