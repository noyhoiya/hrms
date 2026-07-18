import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { performance_form, performance_formId } from './performance_form';
import type { performance_review_detail, performance_review_detailId } from './performance_review_detail';

export interface performance_criteriaAttributes {
  criteria_id: number;
  form_id?: number;
  criteria_name: string;
  description?: string;
  weight?: number;
  created_at?: Date;
  updated_at?: Date;
}

export type performance_criteriaPk = "criteria_id";
export type performance_criteriaId = performance_criteria[performance_criteriaPk];
export type performance_criteriaOptionalAttributes = "criteria_id" | "form_id" | "description" | "weight" | "created_at" | "updated_at";
export type performance_criteriaCreationAttributes = Optional<performance_criteriaAttributes, performance_criteriaOptionalAttributes>;

export class performance_criteria extends Model<performance_criteriaAttributes, performance_criteriaCreationAttributes> implements performance_criteriaAttributes {
  criteria_id!: number;
  form_id?: number;
  criteria_name!: string;
  description?: string;
  weight?: number;
  created_at?: Date;
  updated_at?: Date;

  // performance_criteria hasMany performance_review_detail via criteria_id
  performance_review_details!: performance_review_detail[];
  getPerformance_review_details!: Sequelize.HasManyGetAssociationsMixin<performance_review_detail>;
  setPerformance_review_details!: Sequelize.HasManySetAssociationsMixin<performance_review_detail, performance_review_detailId>;
  addPerformance_review_detail!: Sequelize.HasManyAddAssociationMixin<performance_review_detail, performance_review_detailId>;
  addPerformance_review_details!: Sequelize.HasManyAddAssociationsMixin<performance_review_detail, performance_review_detailId>;
  createPerformance_review_detail!: Sequelize.HasManyCreateAssociationMixin<performance_review_detail>;
  removePerformance_review_detail!: Sequelize.HasManyRemoveAssociationMixin<performance_review_detail, performance_review_detailId>;
  removePerformance_review_details!: Sequelize.HasManyRemoveAssociationsMixin<performance_review_detail, performance_review_detailId>;
  hasPerformance_review_detail!: Sequelize.HasManyHasAssociationMixin<performance_review_detail, performance_review_detailId>;
  hasPerformance_review_details!: Sequelize.HasManyHasAssociationsMixin<performance_review_detail, performance_review_detailId>;
  countPerformance_review_details!: Sequelize.HasManyCountAssociationsMixin;
  // performance_criteria belongsTo performance_form via form_id
  form!: performance_form;
  getForm!: Sequelize.BelongsToGetAssociationMixin<performance_form>;
  setForm!: Sequelize.BelongsToSetAssociationMixin<performance_form, performance_formId>;
  createForm!: Sequelize.BelongsToCreateAssociationMixin<performance_form>;

  static initModel(sequelize: Sequelize.Sequelize): typeof performance_criteria {
    return performance_criteria.init({
    criteria_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    form_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'performance_form',
        key: 'form_id'
      }
    },
    criteria_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    weight: {
      type: DataTypes.DECIMAL(5,2),
      allowNull: true,
      defaultValue: 1.00
    }
  }, {
    sequelize,
    tableName: 'performance_criteria',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "criteria_id" },
        ]
      },
      {
        name: "form_id",
        using: "BTREE",
        fields: [
          { name: "form_id" },
        ]
      },
    ]
  });
  }
}
