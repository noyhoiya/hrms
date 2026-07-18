import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';

export interface attendance_configAttributes {
  con_id: number;
  con_name: string;
  con_office_latitude: string;
  con_office_longitude: string;
  con_ip_address: string;
  employee_id?: number;
  company_id?: number;
  created_at?: Date;
  updated_at?: Date;
}

export type attendance_configPk = "con_id";
export type attendance_configId = attendance_config[attendance_configPk];
export type attendance_configOptionalAttributes = "con_id" | "employee_id" | "created_at" | "updated_at";
export type attendance_configCreationAttributes = Optional<attendance_configAttributes, attendance_configOptionalAttributes>;

export class attendance_config extends Model<attendance_configAttributes, attendance_configCreationAttributes> implements attendance_configAttributes {
  con_id!: number;
  con_name!: string;
  con_office_latitude!: string;
  con_office_longitude!: string;
  con_ip_address!: string;
  employee_id?: number;
  company_id?: number;
  created_at?: Date;
  updated_at?: Date;

  // attendance_config belongsTo employee via employee_id
  employee!: employee;
  getEmployee!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setEmployee!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createEmployee!: Sequelize.BelongsToCreateAssociationMixin<employee>;

  static initModel(sequelize: Sequelize.Sequelize): typeof attendance_config {
    return attendance_config.init({
    con_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    con_name: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    con_office_latitude: {
      type: DataTypes.STRING(20),
      allowNull: false
    },
    con_office_longitude: {
      type: DataTypes.STRING(20),
      allowNull: false
    },
    con_ip_address: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    employee_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'employee',
        key: 'employee_id'
      }
    },
    company_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'company',
        key: 'company_id'
      }
    }
  }, {
    sequelize,
    tableName: 'attendance_config',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "con_id" },
        ]
      },
      {
        name: "attendance_config_ibfk_1_idx",
        using: "BTREE",
        fields: [
          { name: "employee_id" },
        ]
      },
      {
        name: "attendance_config_company",
        using: "BTREE",
        fields: [
          { name: "company_id" },
        ]
      },
    ]
  });
  }
}
