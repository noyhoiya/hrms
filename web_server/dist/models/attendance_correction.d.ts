import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { attendance_record, attendance_recordId } from './attendance_record';
import type { employee, employeeId } from './employee';
export interface attendance_correctionAttributes {
    correction_id: number;
    record_id?: number;
    employee_id?: number;
    request_date: Date;
    current_clock_in?: Date;
    current_clock_out?: Date;
    requested_clock_in?: Date;
    requested_clock_out?: Date;
    reason: string;
    status?: 'Pending' | 'Approved' | 'Rejected';
    approved_by?: number;
    approved_at?: Date;
    rejection_reason?: string;
    created_at?: Date;
    updated_at?: Date;
    is_deleted?: number;
}
export type attendance_correctionPk = "correction_id";
export type attendance_correctionId = attendance_correction[attendance_correctionPk];
export type attendance_correctionOptionalAttributes = "correction_id" | "record_id" | "employee_id" | "current_clock_in" | "current_clock_out" | "requested_clock_in" | "requested_clock_out" | "status" | "approved_by" | "approved_at" | "rejection_reason" | "created_at" | "updated_at" | "is_deleted";
export type attendance_correctionCreationAttributes = Optional<attendance_correctionAttributes, attendance_correctionOptionalAttributes>;
export declare class attendance_correction extends Model<attendance_correctionAttributes, attendance_correctionCreationAttributes> implements attendance_correctionAttributes {
    correction_id: number;
    record_id?: number;
    employee_id?: number;
    request_date: Date;
    current_clock_in?: Date;
    current_clock_out?: Date;
    requested_clock_in?: Date;
    requested_clock_out?: Date;
    reason: string;
    status?: 'Pending' | 'Approved' | 'Rejected';
    approved_by?: number;
    approved_at?: Date;
    rejection_reason?: string;
    created_at?: Date;
    updated_at?: Date;
    is_deleted?: number;
    record: attendance_record;
    getRecord: Sequelize.BelongsToGetAssociationMixin<attendance_record>;
    setRecord: Sequelize.BelongsToSetAssociationMixin<attendance_record, attendance_recordId>;
    createRecord: Sequelize.BelongsToCreateAssociationMixin<attendance_record>;
    employee: employee;
    getEmployee: Sequelize.BelongsToGetAssociationMixin<employee>;
    setEmployee: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
    createEmployee: Sequelize.BelongsToCreateAssociationMixin<employee>;
    approved_by_employee: employee;
    getApproved_by_employee: Sequelize.BelongsToGetAssociationMixin<employee>;
    setApproved_by_employee: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
    createApproved_by_employee: Sequelize.BelongsToCreateAssociationMixin<employee>;
    static initModel(sequelize: Sequelize.Sequelize): typeof attendance_correction;
}
//# sourceMappingURL=attendance_correction.d.ts.map