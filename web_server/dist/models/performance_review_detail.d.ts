import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { performance_criteria, performance_criteriaId } from './performance_criteria';
import type { performance_review, performance_reviewId } from './performance_review';
export interface performance_review_detailAttributes {
    detail_id: number;
    review_id?: number;
    criteria_id?: number;
    rating?: number;
    comments?: string;
    created_at?: Date;
}
export type performance_review_detailPk = "detail_id";
export type performance_review_detailId = performance_review_detail[performance_review_detailPk];
export type performance_review_detailOptionalAttributes = "detail_id" | "review_id" | "criteria_id" | "rating" | "comments" | "created_at";
export type performance_review_detailCreationAttributes = Optional<performance_review_detailAttributes, performance_review_detailOptionalAttributes>;
export declare class performance_review_detail extends Model<performance_review_detailAttributes, performance_review_detailCreationAttributes> implements performance_review_detailAttributes {
    detail_id: number;
    review_id?: number;
    criteria_id?: number;
    rating?: number;
    comments?: string;
    created_at?: Date;
    criterion: performance_criteria;
    getCriterion: Sequelize.BelongsToGetAssociationMixin<performance_criteria>;
    setCriterion: Sequelize.BelongsToSetAssociationMixin<performance_criteria, performance_criteriaId>;
    createCriterion: Sequelize.BelongsToCreateAssociationMixin<performance_criteria>;
    review: performance_review;
    getReview: Sequelize.BelongsToGetAssociationMixin<performance_review>;
    setReview: Sequelize.BelongsToSetAssociationMixin<performance_review, performance_reviewId>;
    createReview: Sequelize.BelongsToCreateAssociationMixin<performance_review>;
    static initModel(sequelize: Sequelize.Sequelize): typeof performance_review_detail;
}
//# sourceMappingURL=performance_review_detail.d.ts.map