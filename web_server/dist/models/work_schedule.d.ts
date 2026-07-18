import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { employee_schedule, employee_scheduleId } from './employee_schedule';
export interface work_scheduleAttributes {
    schedule_id: number;
    schedule_name: string;
    start_time: string;
    end_time: string;
    is_flexible?: number;
    has_break?: number;
    break_duration_minutes?: number;
    working_days: string;
    created_at?: Date;
    updated_at?: Date;
}
export type work_schedulePk = "schedule_id";
export type work_scheduleId = work_schedule[work_schedulePk];
export type work_scheduleOptionalAttributes = "schedule_id" | "is_flexible" | "has_break" | "break_duration_minutes" | "working_days" | "created_at" | "updated_at";
export type work_scheduleCreationAttributes = Optional<work_scheduleAttributes, work_scheduleOptionalAttributes>;
export declare class work_schedule extends Model<work_scheduleAttributes, work_scheduleCreationAttributes> implements work_scheduleAttributes {
    schedule_id: number;
    schedule_name: string;
    start_time: string;
    end_time: string;
    is_flexible?: number;
    has_break?: number;
    break_duration_minutes?: number;
    working_days: string;
    created_at?: Date;
    updated_at?: Date;
    employee_schedules: employee_schedule[];
    getEmployee_schedules: Sequelize.HasManyGetAssociationsMixin<employee_schedule>;
    setEmployee_schedules: Sequelize.HasManySetAssociationsMixin<employee_schedule, employee_scheduleId>;
    addEmployee_schedule: Sequelize.HasManyAddAssociationMixin<employee_schedule, employee_scheduleId>;
    addEmployee_schedules: Sequelize.HasManyAddAssociationsMixin<employee_schedule, employee_scheduleId>;
    createEmployee_schedule: Sequelize.HasManyCreateAssociationMixin<employee_schedule>;
    removeEmployee_schedule: Sequelize.HasManyRemoveAssociationMixin<employee_schedule, employee_scheduleId>;
    removeEmployee_schedules: Sequelize.HasManyRemoveAssociationsMixin<employee_schedule, employee_scheduleId>;
    hasEmployee_schedule: Sequelize.HasManyHasAssociationMixin<employee_schedule, employee_scheduleId>;
    hasEmployee_schedules: Sequelize.HasManyHasAssociationsMixin<employee_schedule, employee_scheduleId>;
    countEmployee_schedules: Sequelize.HasManyCountAssociationsMixin;
    static initModel(sequelize: Sequelize.Sequelize): typeof work_schedule;
}
//# sourceMappingURL=work_schedule.d.ts.map