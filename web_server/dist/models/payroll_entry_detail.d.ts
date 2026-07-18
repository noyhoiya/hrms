import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { payroll_entry, payroll_entryId } from './payroll_entry';
import type { salary_component, salary_componentId } from './salary_component';
export interface payroll_entry_detailAttributes {
    detail_id: number;
    entry_id?: number;
    component_id?: number;
    amount: number;
    created_at?: Date;
}
export type payroll_entry_detailPk = "detail_id";
export type payroll_entry_detailId = payroll_entry_detail[payroll_entry_detailPk];
export type payroll_entry_detailOptionalAttributes = "detail_id" | "entry_id" | "component_id" | "created_at";
export type payroll_entry_detailCreationAttributes = Optional<payroll_entry_detailAttributes, payroll_entry_detailOptionalAttributes>;
export declare class payroll_entry_detail extends Model<payroll_entry_detailAttributes, payroll_entry_detailCreationAttributes> implements payroll_entry_detailAttributes {
    detail_id: number;
    entry_id?: number;
    component_id?: number;
    amount: number;
    created_at?: Date;
    entry: payroll_entry;
    getEntry: Sequelize.BelongsToGetAssociationMixin<payroll_entry>;
    setEntry: Sequelize.BelongsToSetAssociationMixin<payroll_entry, payroll_entryId>;
    createEntry: Sequelize.BelongsToCreateAssociationMixin<payroll_entry>;
    component: salary_component;
    getComponent: Sequelize.BelongsToGetAssociationMixin<salary_component>;
    setComponent: Sequelize.BelongsToSetAssociationMixin<salary_component, salary_componentId>;
    createComponent: Sequelize.BelongsToCreateAssociationMixin<salary_component>;
    static initModel(sequelize: Sequelize.Sequelize): typeof payroll_entry_detail;
}
//# sourceMappingURL=payroll_entry_detail.d.ts.map