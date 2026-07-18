import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { payroll_entry_detail, payroll_entry_detailId } from './payroll_entry_detail';
import type { salary_structure_detail, salary_structure_detailId } from './salary_structure_detail';

export interface salary_componentAttributes {
  component_id: number;
  component_name: string;
  component_type: 'Earning' | 'Deduction';
  description?: string;
  is_system_defined?: number;
  created_at?: Date;
  updated_at?: Date;
}

export type salary_componentPk = "component_id";
export type salary_componentId = salary_component[salary_componentPk];
export type salary_componentOptionalAttributes = "component_id" | "description" | "is_system_defined" | "created_at" | "updated_at";
export type salary_componentCreationAttributes = Optional<salary_componentAttributes, salary_componentOptionalAttributes>;

export class salary_component extends Model<salary_componentAttributes, salary_componentCreationAttributes> implements salary_componentAttributes {
  component_id!: number;
  component_name!: string;
  component_type!: 'Earning' | 'Deduction';
  description?: string;
  is_system_defined?: number;
  created_at?: Date;
  updated_at?: Date;

  // salary_component hasMany payroll_entry_detail via component_id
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
  // salary_component hasMany salary_structure_detail via component_id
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

  static initModel(sequelize: Sequelize.Sequelize): typeof salary_component {
    return salary_component.init({
    component_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    component_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    component_type: {
      type: DataTypes.ENUM('Earning','Deduction'),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    is_system_defined: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 0
    }
  }, {
    sequelize,
    tableName: 'salary_component',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "component_id" },
        ]
      },
    ]
  });
  }
}
