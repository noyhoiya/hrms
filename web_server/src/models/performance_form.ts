import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { performance_criteria, performance_criteriaId } from './performance_criteria';
import type { performance_review, performance_reviewId } from './performance_review';

export interface performance_formAttributes {
  form_id: number;
  form_name: string;
  description?: string;
  is_active?: number;
  created_at?: Date;
  updated_at?: Date;
}

export type performance_formPk = "form_id";
export type performance_formId = performance_form[performance_formPk];
export type performance_formOptionalAttributes = "form_id" | "description" | "is_active" | "created_at" | "updated_at";
export type performance_formCreationAttributes = Optional<performance_formAttributes, performance_formOptionalAttributes>;

export class performance_form extends Model<performance_formAttributes, performance_formCreationAttributes> implements performance_formAttributes {
  form_id!: number;
  form_name!: string;
  description?: string;
  is_active?: number;
  created_at?: Date;
  updated_at?: Date;

  // performance_form hasMany performance_criteria via form_id
  performance_criteria!: performance_criteria[];
  getPerformance_criteria!: Sequelize.HasManyGetAssociationsMixin<performance_criteria>;
  setPerformance_criteria!: Sequelize.HasManySetAssociationsMixin<performance_criteria, performance_criteriaId>;
  addPerformance_criterium!: Sequelize.HasManyAddAssociationMixin<performance_criteria, performance_criteriaId>;
  addPerformance_criteria!: Sequelize.HasManyAddAssociationsMixin<performance_criteria, performance_criteriaId>;
  createPerformance_criterium!: Sequelize.HasManyCreateAssociationMixin<performance_criteria>;
  removePerformance_criterium!: Sequelize.HasManyRemoveAssociationMixin<performance_criteria, performance_criteriaId>;
  removePerformance_criteria!: Sequelize.HasManyRemoveAssociationsMixin<performance_criteria, performance_criteriaId>;
  hasPerformance_criterium!: Sequelize.HasManyHasAssociationMixin<performance_criteria, performance_criteriaId>;
  hasPerformance_criteria!: Sequelize.HasManyHasAssociationsMixin<performance_criteria, performance_criteriaId>;
  countPerformance_criteria!: Sequelize.HasManyCountAssociationsMixin;
  // performance_form hasMany performance_review via form_id
  performance_reviews!: performance_review[];
  getPerformance_reviews!: Sequelize.HasManyGetAssociationsMixin<performance_review>;
  setPerformance_reviews!: Sequelize.HasManySetAssociationsMixin<performance_review, performance_reviewId>;
  addPerformance_review!: Sequelize.HasManyAddAssociationMixin<performance_review, performance_reviewId>;
  addPerformance_reviews!: Sequelize.HasManyAddAssociationsMixin<performance_review, performance_reviewId>;
  createPerformance_review!: Sequelize.HasManyCreateAssociationMixin<performance_review>;
  removePerformance_review!: Sequelize.HasManyRemoveAssociationMixin<performance_review, performance_reviewId>;
  removePerformance_reviews!: Sequelize.HasManyRemoveAssociationsMixin<performance_review, performance_reviewId>;
  hasPerformance_review!: Sequelize.HasManyHasAssociationMixin<performance_review, performance_reviewId>;
  hasPerformance_reviews!: Sequelize.HasManyHasAssociationsMixin<performance_review, performance_reviewId>;
  countPerformance_reviews!: Sequelize.HasManyCountAssociationsMixin;

  static initModel(sequelize: Sequelize.Sequelize): typeof performance_form {
    return performance_form.init({
    form_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    form_name: {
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
    tableName: 'performance_form',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "form_id" },
        ]
      },
    ]
  });
  }
}
