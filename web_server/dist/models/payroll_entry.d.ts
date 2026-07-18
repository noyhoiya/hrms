import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
import type { payroll_entry_detail, payroll_entry_detailId } from './payroll_entry_detail';
import type { payroll_period, payroll_periodId } from './payroll_period';
export interface payroll_entryAttributes {
    entry_id: number;
    period_id?: number;
    employee_id?: number;
    total_earnings: number;
    total_deductions: number;
    net_pay: number;
    payment_method?: 'Bank Transfer' | 'Cash' | 'Cheque';
    status?: 'Pending' | 'Paid' | 'Cancelled';
    notes?: string;
    created_at?: Date;
    updated_at?: Date;
}
export type payroll_entryPk = "entry_id";
export type payroll_entryId = payroll_entry[payroll_entryPk];
export type payroll_entryOptionalAttributes = "entry_id" | "period_id" | "employee_id" | "payment_method" | "status" | "notes" | "created_at" | "updated_at";
export type payroll_entryCreationAttributes = Optional<payroll_entryAttributes, payroll_entryOptionalAttributes>;
export declare class payroll_entry extends Model<payroll_entryAttributes, payroll_entryCreationAttributes> implements payroll_entryAttributes {
    entry_id: number;
    period_id?: number;
    employee_id?: number;
    total_earnings: number;
    total_deductions: number;
    net_pay: number;
    payment_method?: 'Bank Transfer' | 'Cash' | 'Cheque';
    status?: 'Pending' | 'Paid' | 'Cancelled';
    notes?: string;
    created_at?: Date;
    updated_at?: Date;
    employee: employee;
    getEmployee: Sequelize.BelongsToGetAssociationMixin<employee>;
    setEmployee: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
    createEmployee: Sequelize.BelongsToCreateAssociationMixin<employee>;
    payroll_entry_details: payroll_entry_detail[];
    getPayroll_entry_details: Sequelize.HasManyGetAssociationsMixin<payroll_entry_detail>;
    setPayroll_entry_details: Sequelize.HasManySetAssociationsMixin<payroll_entry_detail, payroll_entry_detailId>;
    addPayroll_entry_detail: Sequelize.HasManyAddAssociationMixin<payroll_entry_detail, payroll_entry_detailId>;
    addPayroll_entry_details: Sequelize.HasManyAddAssociationsMixin<payroll_entry_detail, payroll_entry_detailId>;
    createPayroll_entry_detail: Sequelize.HasManyCreateAssociationMixin<payroll_entry_detail>;
    removePayroll_entry_detail: Sequelize.HasManyRemoveAssociationMixin<payroll_entry_detail, payroll_entry_detailId>;
    removePayroll_entry_details: Sequelize.HasManyRemoveAssociationsMixin<payroll_entry_detail, payroll_entry_detailId>;
    hasPayroll_entry_detail: Sequelize.HasManyHasAssociationMixin<payroll_entry_detail, payroll_entry_detailId>;
    hasPayroll_entry_details: Sequelize.HasManyHasAssociationsMixin<payroll_entry_detail, payroll_entry_detailId>;
    countPayroll_entry_details: Sequelize.HasManyCountAssociationsMixin;
    period: payroll_period;
    getPeriod: Sequelize.BelongsToGetAssociationMixin<payroll_period>;
    setPeriod: Sequelize.BelongsToSetAssociationMixin<payroll_period, payroll_periodId>;
    createPeriod: Sequelize.BelongsToCreateAssociationMixin<payroll_period>;
    static initModel(sequelize: Sequelize.Sequelize): typeof payroll_entry;
}
//# sourceMappingURL=payroll_entry.d.ts.map