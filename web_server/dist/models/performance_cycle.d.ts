import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { performance_review, performance_reviewId } from './performance_review';
export interface performance_cycleAttributes {
    cycle_id: number;
    cycle_name: string;
    start_date: string;
    end_date: string;
    status?: 'Draft' | 'Active' | 'Completed' | 'Cancelled';
    created_at?: Date;
    updated_at?: Date;
}
export type performance_cyclePk = "cycle_id";
export type performance_cycleId = performance_cycle[performance_cyclePk];
export type performance_cycleOptionalAttributes = "cycle_id" | "status" | "created_at" | "updated_at";
export type performance_cycleCreationAttributes = Optional<performance_cycleAttributes, performance_cycleOptionalAttributes>;
export declare class performance_cycle extends Model<performance_cycleAttributes, performance_cycleCreationAttributes> implements performance_cycleAttributes {
    cycle_id: number;
    cycle_name: string;
    start_date: string;
    end_date: string;
    status?: 'Draft' | 'Active' | 'Completed' | 'Cancelled';
    created_at?: Date;
    updated_at?: Date;
    performance_reviews: performance_review[];
    getPerformance_reviews: Sequelize.HasManyGetAssociationsMixin<performance_review>;
    setPerformance_reviews: Sequelize.HasManySetAssociationsMixin<performance_review, performance_reviewId>;
    addPerformance_review: Sequelize.HasManyAddAssociationMixin<performance_review, performance_reviewId>;
    addPerformance_reviews: Sequelize.HasManyAddAssociationsMixin<performance_review, performance_reviewId>;
    createPerformance_review: Sequelize.HasManyCreateAssociationMixin<performance_review>;
    removePerformance_review: Sequelize.HasManyRemoveAssociationMixin<performance_review, performance_reviewId>;
    removePerformance_reviews: Sequelize.HasManyRemoveAssociationsMixin<performance_review, performance_reviewId>;
    hasPerformance_review: Sequelize.HasManyHasAssociationMixin<performance_review, performance_reviewId>;
    hasPerformance_reviews: Sequelize.HasManyHasAssociationsMixin<performance_review, performance_reviewId>;
    countPerformance_reviews: Sequelize.HasManyCountAssociationsMixin;
    static initModel(sequelize: Sequelize.Sequelize): typeof performance_cycle;
}
//# sourceMappingURL=performance_cycle.d.ts.map