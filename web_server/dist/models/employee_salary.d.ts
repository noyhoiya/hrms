import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
import type { salary_structure, salary_structureId } from './salary_structure';
export interface employee_salaryAttributes {
    salary_id: number;
    employee_id?: number;
    structure_id?: number;
    basic_salary: number;
    effective_date: string;
    end_date?: string;
    bank_name?: string;
    bank_account?: string;
    account_holder_name?: string;
    tax_id?: string;
    created_at?: Date;
    updated_at?: Date;
}
export type employee_salaryPk = "salary_id";
export type employee_salaryId = employee_salary[employee_salaryPk];
export type employee_salaryOptionalAttributes = "salary_id" | "employee_id" | "structure_id" | "end_date" | "bank_name" | "bank_account" | "account_holder_name" | "tax_id" | "created_at" | "updated_at";
export type employee_salaryCreationAttributes = Optional<employee_salaryAttributes, employee_salaryOptionalAttributes>;
export declare class employee_salary extends Model<employee_salaryAttributes, employee_salaryCreationAttributes> implements employee_salaryAttributes {
    salary_id: number;
    employee_id?: number;
    structure_id?: number;
    basic_salary: number;
    effective_date: string;
    end_date?: string;
    bank_name?: string;
    bank_account?: string;
    account_holder_name?: string;
    tax_id?: string;
    created_at?: Date;
    updated_at?: Date;
    employee: employee;
    getEmployee: Sequelize.BelongsToGetAssociationMixin<employee>;
    setEmployee: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
    createEmployee: Sequelize.BelongsToCreateAssociationMixin<employee>;
    structure: salary_structure;
    getStructure: Sequelize.BelongsToGetAssociationMixin<salary_structure>;
    setStructure: Sequelize.BelongsToSetAssociationMixin<salary_structure, salary_structureId>;
    createStructure: Sequelize.BelongsToCreateAssociationMixin<salary_structure>;
    static initModel(sequelize: Sequelize.Sequelize): typeof employee_salary;
}
//# sourceMappingURL=employee_salary.d.ts.map