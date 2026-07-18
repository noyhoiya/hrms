import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { employee_salary, employee_salaryId } from './employee_salary';
import type { salary_structure_detail, salary_structure_detailId } from './salary_structure_detail';

export interface salary_structureAttributes {
  structure_id: number;
  structure_name: string;
  description?: string;
  is_active?: number;
  created_at?: Date;
  updated_at?: Date;
}

export type salary_structurePk = "structure_id";
export type salary_structureId = salary_structure[salary_structurePk];
export type salary_structureOptionalAttributes = "structure_id" | "description" | "is_active" | "created_at" | "updated_at";
export type salary_structureCreationAttributes = Optional<salary_structureAttributes, salary_structureOptionalAttributes>;

export class salary_structure extends Model<salary_structureAttributes, salary_structureCreationAttributes> implements salary_structureAttributes {
  structure_id!: number;
  structure_name!: string;
  description?: string;
  is_active?: number;
  created_at?: Date;
  updated_at?: Date;

  // salary_structure hasMany employee_salary via structure_id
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
  // salary_structure hasMany salary_structure_detail via structure_id
  salary_structure_details!: salary_structure_detail[];
  getSalary_structure_details!: Sequelize.HasManyGetAssociationsMixin<salary_structure_detail>;
  setSalary_structure_details!: Sequelize.HasManySetAssociationsMixin<salary_structure_detail, salary_structure_detailId>;
  addSalary_structure_detail!: Sequelize.HasManyAddAssociationMixin<salary_structure_detail, salary_structure_detailId>;
  addSalary_structure_details!: Sequelize.HasManyAddAssociationsMixin<salary_structure_detail, salary_structure_detailId>;
  createSalary_structure_detail!: Sequelize.HasManyCreateAssociationMixin<salary_structure_detail>;
  removeSalary_structure_detail!: Sequelize.HasManyRemoveAssociationMixin<salary_structure_detail, salary_structure_detailId>;
  removeSalary_structure_details!: Sequelize.HasManyRemoveAssociationsMixin<salary_structure_detail, salary_structure_detailId>;
  hasSalary_structure_detail!: Sequelize.HasManyHasAssociationMixin<salary_structure_detail, salary_structure_detailId>;
  hasSalary_structure_details!: Sequelize.HasManyHasAssociationsMixin<salary_structure_detail, salary_structure_detailId>;
  countSalary_structure_details!: Sequelize.HasManyCountAssociationsMixin;

  static initModel(sequelize: Sequelize.Sequelize): typeof salary_structure {
    return salary_structure.init({
    structure_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    structure_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 1
    }
  }, {
    sequelize,
    tableName: 'salary_structure',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "structure_id" },
        ]
      },
    ]
  });
  }
}
