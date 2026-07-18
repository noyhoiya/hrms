import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { employee, employeeId } from './employee';
import type { work_schedule, work_scheduleId } from './work_schedule';
export interface employee_scheduleAttributes {
    employee_schedule_id: number;
    employee_id?: number;
    schedule_id?: number;
    effective_date: string;
    end_date?: string;
    created_at?: Date;
    updated_at?: Date;
}
export type employee_schedulePk = "employee_schedule_id";
export type employee_scheduleId = employee_schedule[employee_schedulePk];
export type employee_scheduleOptionalAttributes = "employee_schedule_id" | "employee_id" | "schedule_id" | "end_date" | "created_at" | "updated_at";
export type employee_scheduleCreationAttributes = Optional<employee_scheduleAttributes, employee_scheduleOptionalAttributes>;
export declare class employee_schedule extends Model<employee_scheduleAttributes, employee_scheduleCreationAttributes> implements employee_scheduleAttributes {
    employee_schedule_id: number;
    employee_id?: number;
    schedule_id?: number;
    effective_date: string;
    end_date?: string;
    created_at?: Date;
    updated_at?: Date;
    employee: employee;
    getEmployee: Sequelize.BelongsToGetAssociationMixin<employee>;
    setEmployee: Sequelize.BelongsToSetAssociationMixin<employee, employeeId>;
    createEmployee: Sequelize.BelongsToCreateAssociationMixin<employee>;
    schedule: work_schedule;
    getSchedule: Sequelize.BelongsToGetAssociationMixin<work_schedule>;
    setSchedule: Sequelize.BelongsToSetAssociationMixin<work_schedule, work_scheduleId>;
    createSchedule: Sequelize.BelongsToCreateAssociationMixin<work_schedule>;
    static initModel(sequelize: Sequelize.Sequelize): typeof employee_schedule;
}
//# sourceMappingURL=employee_schedule.d.ts.map