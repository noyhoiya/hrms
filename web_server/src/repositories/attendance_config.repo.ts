import { attendance_config, attendance_configCreationAttributes } from "../models/attendance_config";
import { db } from "../models/init-models";
import { logger } from "../utils/logger";
import { Op, Sequelize, where } from "sequelize";

export class AttendanceConfigRepository {
    async create(data: attendance_configCreationAttributes): Promise<attendance_config> {
        try {
            const newAttendanceConfig = await db.attendance_config.create(data);
            logger.info(`Attendance config created: ${JSON.stringify(newAttendanceConfig)}`);
            return newAttendanceConfig;
        } catch (error) {
            logger.error('Error creating attendance config: ', error);
            throw error;
        }
    }
    async findById(id: number): Promise<attendance_config | null> {
        return await db.attendance_config.findOne({
            where: { con_id: id }
        });
    }

    async findByComId(id: number): Promise<attendance_config | null> {
        return await db.attendance_config.findOne({
            where: { company_id: id }
        });
    }

    async update(id: number, data: Partial<attendance_configCreationAttributes>): Promise<attendance_config | null> {
        const attendanceConfig = await this.findById(id);
        if (!attendanceConfig) {
            logger.error(`attendance config with ID ${id} not found`);
            return null;
        }

        const updateAttendanceConfig = await attendanceConfig.update(data, {
            where: { con_id: id }
        });
        logger.info(`attendance config updated: ${JSON.stringify(updateAttendanceConfig)}`);
        return updateAttendanceConfig;
    }
}

export const AttendanceConfigRepo = new AttendanceConfigRepository()