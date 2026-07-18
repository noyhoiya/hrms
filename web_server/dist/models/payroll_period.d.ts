import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { payroll_entry, payroll_entryId } from './payroll_entry';
export interface payroll_periodAttributes {
    period_id: number;
    period_name: string;
    start_date: string;
    end_date: string;
    payment_date: string;
    status?: 'Draft' | 'Processing' | 'Completed' | 'Cancelled';
    created_at?: Date;
    updated_at?: Date;
}
export type payroll_periodPk = "period_id";
export type payroll_periodId = payroll_period[payroll_periodPk];
export type payroll_periodOptionalAttributes = "period_id" | "status" | "created_at" | "updated_at";
export type payroll_periodCreationAttributes = Optional<payroll_periodAttributes, payroll_periodOptionalAttributes>;
export declare class payroll_period extends Model<payroll_periodAttributes, payroll_periodCreationAttributes> implements payroll_periodAttributes {
    period_id: number;
    period_name: string;
    start_date: string;
    end_date: string;
    payment_date: string;
    status?: 'Draft' | 'Processing' | 'Completed' | 'Cancelled';
    created_at?: Date;
    updated_at?: Date;
    payroll_entries: payroll_entry[];
    getPayroll_entries: Sequelize.HasManyGetAssociationsMixin<payroll_entry>;
    setPayroll_entries: Sequelize.HasManySetAssociationsMixin<payroll_entry, payroll_entryId>;
    addPayroll_entry: Sequelize.HasManyAddAssociationMixin<payroll_entry, payroll_entryId>;
    addPayroll_entries: Sequelize.HasManyAddAssociationsMixin<payroll_entry, payroll_entryId>;
    createPayroll_entry: Sequelize.HasManyCreateAssociationMixin<payroll_entry>;
    removePayroll_entry: Sequelize.HasManyRemoveAssociationMixin<payroll_entry, payroll_entryId>;
    removePayroll_entries: Sequelize.HasManyRemoveAssociationsMixin<payroll_entry, payroll_entryId>;
    hasPayroll_entry: Sequelize.HasManyHasAssociationMixin<payroll_entry, payroll_entryId>;
    hasPayroll_entries: Sequelize.HasManyHasAssociationsMixin<payroll_entry, payroll_entryId>;
    countPayroll_entries: Sequelize.HasManyCountAssociationsMixin;
    static initModel(sequelize: Sequelize.Sequelize): typeof payroll_period;
}
//# sourceMappingURL=payroll_period.d.ts.map