import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { department, departmentId } from './department';
import type { employee, employeeId } from './employee';
import type { leave_application_approver, leave_application_approverId } from './leave_application_approver';
import type { leave_type, leave_typeId } from './leave_type';
export interface leave_approverAttributes {
    approver_id: number;
    employee_id?: number;
    department_id?: number;
    leave_type_id?: number;
    approver_order: number;
    is_active?: number;
    created_at?: Date;
    updated_at?: Date;
}
export type leave_approverPk = "approver_id";
export type leave_approverId = leave_approver[leave_approverPk];
export type leave_approverOptionalAttributes = "approver_id" | "employee_id" | "department_id" | "leave_type_id" | "created_at" | "updated_at";
export type leave_approverCreationAttributes = Optional<leave_approverAttributes, leave_approverOptionalAttributes>;
export declare class leave_approver extends Model<leave_approverAttributes, leave_approverCreationAttributes> implements leave_approverAttributes {
    approver_id: number;
    employee_id?: number;
    department_id?: number;
    leave_type_id?: number;
    approver_order: number;
    is_active?: number;
    created_at?: Date;
    updated_at?: Date;
    department: department;
    getDepartment: Sequelize.BelongsToGetAssociationMixin<department>;
    setDepartment: Sequelize.BelongsToSetAssociationMixin<department, departmentId>;
    createDepartment: Sequelize.BelongsToCreateAssociationMixin<department>;
    employee: employee;
    getEmployee: Sequelize.BelongsToGetAssociationMixin<employee>;
    setEmployee: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
    createEmployee: Sequelize.BelongsToCreateAssociationMixin<employee>;
    leave_application_approvers: leave_application_approver[];
    getLeave_application_approvers: Sequelize.HasManyGetAssociationsMixin<leave_application_approver>;
    setLeave_application_approvers: Sequelize.HasManySetAssociationsMixin<leave_application_approver, leave_application_approverId>;
    addLeave_application_approver: Sequelize.HasManyAddAssociationMixin<leave_application_approver, leave_application_approverId>;
    addLeave_application_approvers: Sequelize.HasManyAddAssociationsMixin<leave_application_approver, leave_application_approverId>;
    createLeave_application_approver: Sequelize.HasManyCreateAssociationMixin<leave_application_approver>;
    removeLeave_application_approver: Sequelize.HasManyRemoveAssociationMixin<leave_application_approver, leave_application_approverId>;
    removeLeave_application_approvers: Sequelize.HasManyRemoveAssociationsMixin<leave_application_approver, leave_application_approverId>;
    hasLeave_application_approver: Sequelize.HasManyHasAssociationMixin<leave_application_approver, leave_application_approverId>;
    hasLeave_application_approvers: Sequelize.HasManyHasAssociationsMixin<leave_application_approver, leave_application_approverId>;
    countLeave_application_approvers: Sequelize.HasManyCountAssociationsMixin;
    leave_type: leave_type;
    getLeave_type: Sequelize.BelongsToGetAssociationMixin<leave_type>;
    setLeave_type: Sequelize.BelongsToSetAssociationMixin<leave_type, leave_typeId>;
    createLeave_type: Sequelize.BelongsToCreateAssociationMixin<leave_type>;
    static initModel(sequelize: Sequelize.Sequelize): typeof leave_approver;
}
//# sourceMappingURL=leave_approver.d.ts.map