import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { salary_component, salary_componentId } from './salary_component';
import type { salary_structure, salary_structureId } from './salary_structure';

export interface salary_structure_detailAttributes {
  detail_id: number;
  structure_id?: number;
  component_id?: number;
  calculation_type: 'Fixed' | 'Percentage' | 'Formula';
  value: number;
  is_taxable?: number;
  is_deduction?: number;
  created_at?: Date;
  updated_at?: Date;
}

export type salary_structure_detailPk = "detail_id";
export type salary_structure_detailId = salary_structure_detail[salary_structure_detailPk];
export type salary_structure_detailOptionalAttributes = "detail_id" | "structure_id" | "component_id" | "is_taxable" | "is_deduction" | "created_at" | "updated_at";
export type salary_structure_detailCreationAttributes = Optional<salary_structure_detailAttributes, salary_structure_detailOptionalAttributes>;

export class salary_structure_detail extends Model<salary_structure_detailAttributes, salary_structure_detailCreationAttributes> implements salary_structure_detailAttributes {
  detail_id!: number;
  structure_id?: number;
  component_id?: number;
  calculation_type!: 'Fixed' | 'Percentage' | 'Formula';
  value!: number;
  is_taxable?: number;
  is_deduction?: number;
  created_at?: Date;
  updated_at?: Date;

  // salary_structure_detail belongsTo salary_component via component_id
  component!: salary_component;
  getComponent!: Sequelize.BelongsToGetAssociationMixin<salary_component>;
  setComponent!: Sequelize.BelongsToSetAssociationMixin<salary_component, salary_componentId>;
  createComponent!: Sequelize.BelongsToCreateAssociationMixin<salary_component>;
  // salary_structure_detail belongsTo salary_structure via structure_id
  structure!: salary_structure;
  getStructure!: Sequelize.BelongsToGetAssociationMixin<salary_structure>;
  setStructure!: Sequelize.BelongsToSetAssociationMixin<salary_structure, salary_structureId>;
  createStructure!: Sequelize.BelongsToCreateAssociationMixin<salary_structure>;

  static initModel(sequelize: Sequelize.Sequelize): typeof salary_structure_detail {
    return salary_structure_detail.init({
    detail_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    structure_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'salary_structure',
        key: 'structure_id'
      }
    },
    component_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'salary_component',
        key: 'component_id'
      }
    },
    calculation_type: {
      type: DataTypes.ENUM('Fixed','Percentage','Formula'),
      allowNull: false
    },
    value: {
      type: DataTypes.DECIMAL(12,2),
      allowNull: false
    },
    is_taxable: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 1
    },
    is_deduction: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 0
    }
  }, {
    sequelize,
    tableName: 'salary_structure_detail',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "detail_id" },
        ]
      },
      {
        name: "structure_id",
        using: "BTREE",
        fields: [
          { name: "structure_id" },
        ]
      },
      {
        name: "component_id",
        using: "BTREE",
        fields: [
          { name: "component_id" },
        ]
      },
    ]
  });
  }
}
