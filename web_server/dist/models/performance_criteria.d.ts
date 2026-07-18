import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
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
export declare class performance_criteria extends Model<performance_criteriaAttributes, performance_criteriaCreationAttributes> implements performance_criteriaAttributes {
    criteria_id: number;
    form_id?: number;
    criteria_name: string;
    description?: string;
    weight?: number;
    created_at?: Date;
    updated_at?: Date;
    performance_review_details: performance_review_detail[];
    getPerformance_review_details: Sequelize.HasManyGetAssociationsMixin<performance_review_detail>;
    setPerformance_review_details: Sequelize.HasManySetAssociationsMixin<performance_review_detail, performance_review_detailId>;
    addPerformance_review_detail: Sequelize.HasManyAddAssociationMixin<performance_review_detail, performance_review_detailId>;
    addPerformance_review_details: Sequelize.HasManyAddAssociationsMixin<performance_review_detail, performance_review_detailId>;
    createPerformance_review_detail: Sequelize.HasManyCreateAssociationMixin<performance_review_detail>;
    removePerformance_review_detail: Sequelize.HasManyRemoveAssociationMixin<performance_review_detail, performance_review_detailId>;
    removePerformance_review_details: Sequelize.HasManyRemoveAssociationsMixin<performance_review_detail, performance_review_detailId>;
    hasPerformance_review_detail: Sequelize.HasManyHasAssociationMixin<performance_review_detail, performance_review_detailId>;
    hasPerformance_review_details: Sequelize.HasManyHasAssociationsMixin<performance_review_detail, performance_review_detailId>;
    countPerformance_review_details: Sequelize.HasManyCountAssociationsMixin;
    form: performance_form;
    getForm: Sequelize.BelongsToGetAssociationMixin<performance_form>;
    setForm: Sequelize.BelongsToSetAssociationMixin<performance_form, performance_formId>;
    createForm: Sequelize.BelongsToCreateAssociationMixin<performance_form>;
    static initModel(sequelize: Sequelize.Sequelize): typeof performance_criteria;
}
//# sourceMappingURL=performance_criteria.d.ts.map