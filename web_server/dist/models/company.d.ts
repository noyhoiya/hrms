import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
export interface companyAttributes {
    company_id: number;
    company_name: string;
    company_address?: string;
    company_email?: string;
    company_phone?: string;
    company_logo_path?: string;
    created_at?: Date;
    updated_at?: Date;
}
export type companyPk = "company_id";
export type companyId = company[companyPk];
export type companyOptionalAttributes = "company_id" | "company_address" | "company_email" | "company_phone" | "company_logo_path" | "created_at" | "updated_at";
export type companyCreationAttributes = Optional<companyAttributes, companyOptionalAttributes>;
export declare class company extends Model<companyAttributes, companyCreationAttributes> implements companyAttributes {
    company_id: number;
    company_name: string;
    company_address?: string;
    company_email?: string;
    company_phone?: string;
    company_logo_path?: string;
    created_at?: Date;
    updated_at?: Date;
    employees: employee[];
    getEmployees: Sequelize.HasManyGetAssociationsMixin<employee>;
    setEmployees: Sequelize.HasManySetAssociationsMixin<employee, employeeId>;
    addEmployee: Sequelize.HasManyAddAssociationMixin<employee, employeeId>;
    addEmployees: Sequelize.HasManyAddAssociationsMixin<employee, employeeId>;
    createEmployee: Sequelize.HasManyCreateAssociationMixin<employee>;
    removeEmployee: Sequelize.HasManyRemoveAssociationMixin<employee, employeeId>;
    removeEmployees: Sequelize.HasManyRemoveAssociationsMixin<employee, employeeId>;
    hasEmployee: Sequelize.HasManyHasAssociationMixin<employee, employeeId>;
    hasEmployees: Sequelize.HasManyHasAssociationsMixin<employee, employeeId>;
    countEmployees: Sequelize.HasManyCountAssociationsMixin;
    static initModel(sequelize: Sequelize.Sequelize): typeof company;
}
//# sourceMappingURL=company.d.ts.map