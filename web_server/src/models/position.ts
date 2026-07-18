import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { department, departmentId } from './department';
import type { employee, employeeId } from './employee';

export interface positionAttributes {
  position_id: number;
  position_title: string;
  department_id?: number;
  job_description?: string;
  minimum_salary?: number;
  maximum_salary?: number;
  is_management?: number;
  created_at?: Date;
  updated_at?: Date;
  is_active?: number;
}

export type positionPk = "position_id";
export type positionId = position[positionPk];
export type positionOptionalAttributes = "position_id" | "department_id" | "job_description" | "minimum_salary" | "maximum_salary" | "is_management" | "created_at" | "updated_at" | "is_active";
export type positionCreationAttributes = Optional<positionAttributes, positionOptionalAttributes>;

export class position extends Model<positionAttributes, positionCreationAttributes> implements positionAttributes {
  position_id!: number;
  position_title!: string;
  department_id?: number;
  job_description?: string;
  minimum_salary?: number;
  maximum_salary?: number;
  is_management?: number;
  created_at?: Date;
  updated_at?: Date;
  is_active?: number;

  // position belongsTo department via department_id
  department!: department;
  getDepartment!: Sequelize.BelongsToGetAssociationMixin<department>;
  setDepartment!: Sequelize.BelongsToSetAssociationMixin<department, departmentId>;
  createDepartment!: Sequelize.BelongsToCreateAssociationMixin<department>;
  // position hasMany employee via position_id
  employees!: employee[];
  getEmployees!: Sequelize.HasManyGetAssociationsMixin<employee>;
  setEmployees!: Sequelize.HasManySetAssociationsMixin<employee, employeeId>;
  addEmployee!: Sequelize.HasManyAddAssociationMixin<employee, employeeId>;
  addEmployees!: Sequelize.HasManyAddAssociationsMixin<employee, employeeId>;
  createEmployee!: Sequelize.HasManyCreateAssociationMixin<employee>;
  removeEmployee!: Sequelize.HasManyRemoveAssociationMixin<employee, employeeId>;
  removeEmployees!: Sequelize.HasManyRemoveAssociationsMixin<employee, employeeId>;
  hasEmployee!: Sequelize.HasManyHasAssociationMixin<employee, employeeId>;
  hasEmployees!: Sequelize.HasManyHasAssociationsMixin<employee, employeeId>;
  countEmployees!: Sequelize.HasManyCountAssociationsMixin;

  static initModel(sequelize: Sequelize.Sequelize): typeof position {
    return position.init({
    position_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    position_title: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    department_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'department',
        key: 'department_id'
      }
    },
    job_description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    minimum_salary: {
      type: DataTypes.DECIMAL(12,2),
      allowNull: true
    },
    maximum_salary: {
      type: DataTypes.DECIMAL(12,2),
      allowNull: true
    },
    is_management: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 0
    }, 
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 1
    }
  }, {
    sequelize,
    tableName: 'position',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "position_id" },
        ]
      },
      {
        name: "department_id",
        using: "BTREE",
        fields: [
          { name: "department_id" },
        ]
      },
    ]
  });
  }
}
