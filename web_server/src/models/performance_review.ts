import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
import type { performance_cycle, performance_cycleId } from './performance_cycle';
import type { performance_form, performance_formId } from './performance_form';
import type { performance_review_detail, performance_review_detailId } from './performance_review_detail';

export interface performance_reviewAttributes {
  review_id: number;
  cycle_id?: number;
  employee_id?: number;
  reviewer_id?: number;
  form_id?: number;
  review_date?: string;
  overall_rating?: number;
  comments?: string;
  status?: 'Draft' | 'Completed' | 'Cancelled';
  created_at?: Date;
  updated_at?: Date;
}

export type performance_reviewPk = "review_id";
export type performance_reviewId = performance_review[performance_reviewPk];
export type performance_reviewOptionalAttributes = "review_id" | "cycle_id" | "employee_id" | "reviewer_id" | "form_id" | "review_date" | "overall_rating" | "comments" | "status" | "created_at" | "updated_at";
export type performance_reviewCreationAttributes = Optional<performance_reviewAttributes, performance_reviewOptionalAttributes>;

export class performance_review extends Model<performance_reviewAttributes, performance_reviewCreationAttributes> implements performance_reviewAttributes {
  review_id!: number;
  cycle_id?: number;
  employee_id?: number;
  reviewer_id?: number;
  form_id?: number;
  review_date?: string;
  overall_rating?: number;
  comments?: string;
  status?: 'Draft' | 'Completed' | 'Cancelled';
  created_at?: Date;
  updated_at?: Date;

  // performance_review belongsTo employee via employee_id
  employee!: employee;
  getEmployee!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setEmployee!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createEmployee!: Sequelize.BelongsToCreateAssociationMixin<employee>;
  // performance_review belongsTo employee via reviewer_id
  reviewer!: employee;
  getReviewer!: Sequelize.BelongsToGetAssociationMixin<employee>;
  setReviewer!: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
  createReviewer!: Sequelize.BelongsToCreateAssociationMixin<employee>;
  // performance_review belongsTo performance_cycle via cycle_id
  cycle!: performance_cycle;
  getCycle!: Sequelize.BelongsToGetAssociationMixin<performance_cycle>;
  setCycle!: Sequelize.BelongsToSetAssociationMixin<performance_cycle, performance_cycleId>;
  createCycle!: Sequelize.BelongsToCreateAssociationMixin<performance_cycle>;
  // performance_review belongsTo performance_form via form_id
  form!: performance_form;
  getForm!: Sequelize.BelongsToGetAssociationMixin<performance_form>;
  setForm!: Sequelize.BelongsToSetAssociationMixin<performance_form, performance_formId>;
  createForm!: Sequelize.BelongsToCreateAssociationMixin<performance_form>;
  // performance_review hasMany performance_review_detail via review_id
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

  static initModel(sequelize: Sequelize.Sequelize): typeof performance_review {
    return performance_review.init({
    review_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    cycle_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'performance_cycle',
        key: 'cycle_id'
      }
    },
    employee_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'employee',
        key: 'employee_id'
      }
    },
    reviewer_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'employee',
        key: 'employee_id'
      }
    },
    form_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'performance_form',
        key: 'form_id'
      }
    },
    review_date: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    overall_rating: {
      type: DataTypes.DECIMAL(3,1),
      allowNull: true
    },
    comments: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('Draft','Completed','Cancelled'),
      allowNull: true,
      defaultValue: "Draft"
    }
  }, {
    sequelize,
    tableName: 'performance_review',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "review_id" },
        ]
      },
      {
        name: "cycle_id",
        using: "BTREE",
        fields: [
          { name: "cycle_id" },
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
        name: "reviewer_id",
        using: "BTREE",
        fields: [
          { name: "reviewer_id" },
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
