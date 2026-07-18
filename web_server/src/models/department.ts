import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
import type { leave_approver, leave_approverId } from './leave_approver';
import type { position, positionId } from './position';

export interface departmentAttributes {
  department_id: number;
  department_name: string;
  manager_id?: number;
  location?: string;
  description?: string;
  is_active?: number;
  created_at?: Date;
  updated_at?: Date;
}

export type departmentPk = "department_id";
export type departmentId = department[departmentPk];
export type departmentOptionalAttributes = "department_id" | "manager_id" | "location" | "description" | "created_at" | "updated_at";
export type departmentCreationAttributes = Optional<departmentAttributes, departmentOptionalAttributes>;

export class department extends Model<departmentAttributes, departmentCreationAttributes> implements departmentAttributes {
  department_id!: number;
  department_name!: string;
  manager_id?: number;
  location?: string;
  description?: string;
  is_active?: number;
  created_at?: Date;
  updated_at?: Date;

  // department hasMany employee via department_id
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
  // department hasMany leave_approver via department_id
  leave_approvers!: leave_approver[];
  getLeave_approvers!: Sequelize.HasManyGetAssociationsMixin<leave_approver>;
  setLeave_approvers!: Sequelize.HasManySetAssociationsMixin<leave_approver, leave_approverId>;
  addLeave_approver!: Sequelize.HasManyAddAssociationMixin<leave_approver, leave_approverId>;
  addLeave_approvers!: Sequelize.HasManyAddAssociationsMixin<leave_approver, leave_approverId>;
  createLeave_approver!: Sequelize.HasManyCreateAssociationMixin<leave_approver>;
  removeLeave_approver!: Sequelize.HasManyRemoveAssociationMixin<leave_approver, leave_approverId>;
  removeLeave_approvers!: Sequelize.HasManyRemoveAssociationsMixin<leave_approver, leave_approverId>;
  hasLeave_approver!: Sequelize.HasManyHasAssociationMixin<leave_approver, leave_approverId>;
  hasLeave_approvers!: Sequelize.HasManyHasAssociationsMixin<leave_approver, leave_approverId>;
  countLeave_approvers!: Sequelize.HasManyCountAssociationsMixin;
  // department hasMany position via department_id
  positions!: position[];
  getPositions!: Sequelize.HasManyGetAssociationsMixin<position>;
  setPositions!: Sequelize.HasManySetAssociationsMixin<position, positionId>;
  addPosition!: Sequelize.HasManyAddAssociationMixin<position, positionId>;
  addPositions!: Sequelize.HasManyAddAssociationsMixin<position, positionId>;
  createPosition!: Sequelize.HasManyCreateAssociationMixin<position>;
  removePosition!: Sequelize.HasManyRemoveAssociationMixin<position, positionId>;
  removePositions!: Sequelize.HasManyRemoveAssociationsMixin<position, positionId>;
  hasPosition!: Sequelize.HasManyHasAssociationMixin<position, positionId>;
  hasPositions!: Sequelize.HasManyHasAssociationsMixin<position, positionId>;
  countPositions!: Sequelize.HasManyCountAssociationsMixin;
  // department belongsTo employee via manager_id
  manager!: employee;
  getManager!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setManager!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createManager!: Sequelize.BelongsToCreateAssociationMixin<employee>;

  static initModel(sequelize: Sequelize.Sequelize): typeof department {
    return department.init({
    department_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    department_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    manager_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'employee',
        key: 'employee_id'
      }
    },
    location: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'location'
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
    tableName: 'department',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "department_id" },
        ]
      },
      {
        name: "manager_id",
        using: "BTREE",
        fields: [
          { name: "manager_id" },
        ]
      },
    ]
  });
  }
}
