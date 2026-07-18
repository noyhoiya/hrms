import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
import type { leave_type, leave_typeId } from './leave_type';
export interface employee_leave_balanceAttributes {
    balance_id: number;
    employee_id?: number;
    leave_type_id?: number;
    total_days: number;
    used_days?: number;
    remaining_days?: number;
    year: number;
    created_at?: Date;
    updated_at?: Date;
}
export type employee_leave_balancePk = "balance_id";
export type employee_leave_balanceId = employee_leave_balance[employee_leave_balancePk];
export type employee_leave_balanceOptionalAttributes = "balance_id" | "employee_id" | "leave_type_id" | "used_days" | "remaining_days" | "created_at" | "updated_at";
export type employee_leave_balanceCreationAttributes = Optional<employee_leave_balanceAttributes, employee_leave_balanceOptionalAttributes>;
export declare class employee_leave_balance extends Model<employee_leave_balanceAttributes, employee_leave_balanceCreationAttributes> implements employee_leave_balanceAttributes {
    balance_id: number;
    employee_id?: number;
    leave_type_id?: number;
    total_days: number;
    used_days?: number;
    remaining_days?: number;
    year: number;
    created_at?: Date;
    updated_at?: Date;
    employee: employee;
    getEmployee: Sequelize.BelongsToGetAssociationMixin<employee>;
    setEmployee: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
    createEmployee: Sequelize.BelongsToCreateAssociationMixin<employee>;
    leave_type: leave_type;
    getLeave_type: Sequelize.BelongsToGetAssociationMixin<leave_type>;
    setLeave_type: Sequelize.BelongsToSetAssociationMixin<leave_type, leave_typeId>;
    createLeave_type: Sequelize.BelongsToCreateAssociationMixin<leave_type>;
    static initModel(sequelize: Sequelize.Sequelize): typeof employee_leave_balance;
}
//# sourceMappingURL=employee_leave_balance.d.ts.map