import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';

export interface companyAttributes {
  company_id: number;
  company_name: string;
  company_address?: string;
  company_email?: string;
  company_phone?: string;
  company_logo_path?: string;
  created_at?: Date;
  updated_at?: Date;
}

export type companyPk = "company_id";
export type companyId = company[companyPk];
export type companyOptionalAttributes = "company_id" | "company_address" | "company_email" | "company_phone" | "company_logo_path" | "created_at" | "updated_at";
export type companyCreationAttributes = Optional<companyAttributes, companyOptionalAttributes>;

export class company extends Model<companyAttributes, companyCreationAttributes> implements companyAttributes {
  company_id!: number;
  company_name!: string;
  company_address?: string;
  company_email?: string;
  company_phone?: string;
  company_logo_path?: string;
  created_at?: Date;
  updated_at?: Date;

  // company hasMany employee via company_id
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

  static initModel(sequelize: Sequelize.Sequelize): typeof company {
    return company.init({
    company_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    company_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    company_address: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    company_email: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    company_phone: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    company_logo_path: {
      type: DataTypes.STRING(255),
      allowNull: true,
      comment: "Path to the company logo image file (e.g., \/uploads\/logos\/company1.png)"
    }
  }, {
    sequelize,
    tableName: 'company',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "company_id" },
        ]
      },
    ]
  });
  }
}
