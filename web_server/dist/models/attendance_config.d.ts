import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
export interface attendance_configAttributes {
    con_id: number;
    con_name: string;
    con_office_latitude: string;
    con_office_longitude: string;
    con_ip_address: string;
    employee_id?: number;
    company_id?: number;
    created_at?: Date;
    updated_at?: Date;
}
export type attendance_configPk = "con_id";
export type attendance_configId = attendance_config[attendance_configPk];
export type attendance_configOptionalAttributes = "con_id" | "employee_id" | "created_at" | "updated_at";
export type attendance_configCreationAttributes = Optional<attendance_configAttributes, attendance_configOptionalAttributes>;
export declare class attendance_config extends Model<attendance_configAttributes, attendance_configCreationAttributes> implements attendance_configAttributes {
    con_id: number;
    con_name: string;
    con_office_latitude: string;
    con_office_longitude: string;
    con_ip_address: string;
    employee_id?: number;
    company_id?: number;
    created_at?: Date;
    updated_at?: Date;
    employee: employee;
    getEmployee: Sequelize.BelongsToGetAssociationMixin<employee>;
    setEmployee: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
    createEmployee: Sequelize.BelongsToCreateAssociationMixin<employee>;
    static initModel(sequelize: Sequelize.Sequelize): typeof attendance_config;
}
//# sourceMappingURL=attendance_config.d.ts.map