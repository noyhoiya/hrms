import { IAttendance_correction } from '../interfaces/attendance_correction';
import { db } from "../models/init-models";
import { logger } from "../utils/logger";
import { Op, Sequelize, where } from "sequelize";

export class AttendanceCorrectionRepository {
    async create(data: IAttendance_correction) {
        try {
            const newCorrection = await db.attendance_correction.create(data);
            logger.info(`Attendance correction created: ${JSON.stringify(newCorrection)}`);
            return newCorrection;
        } catch (error) {
            logger.error(`Error creating attendance correction: `, error);
            throw error;
        }
    }

    async findById(correctionId: number) {
        return await db.attendance_correction.findByPk(correctionId);
    }

    async findAll(employeeId: number, limit: number, page: number) {
        const parsedLimit = parseInt(String(limit), 10) || 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = (parsedPage - 1) * parsedLimit;

        try {
            const { count, rows } = await db.attendance_correction.findAndCountAll({
                where: { employee_id: employeeId },
                limit: parsedLimit,
                offset: offset
            });
            return {
                data: rows,
                total: count,
                currentPage: parsedPage,
            };
        } catch (error) {
            logger.error(`Error finding attendance corrections: ${error}`);
            throw error;
        }
    }

    async update(correctionId: number, data: IAttendance_correction) {
        const correction = await this.findById(correctionId);
        if (!correction) {
            logger.error(`Attendance correction with ID ${correctionId} not found`);
            return null;
        }

        const updatedCorrection = await db.attendance_correction.update(data,
            {
                where: {    correction_id: correctionId }
            }
        );
        logger.info(`Attendance correction updated: ${JSON.stringify(updatedCorrection)}`);
        return updatedCorrection;
    }

    async delete(correctionId: number) {
        const correction = await this.findById(correctionId);
        if (!correction) {
            logger.error(`Attendance correction with ID ${correctionId} not found`);
            return null;
        }

        await db.attendance_correction.update(
            { 
                is_deleted: 1,
                updated_at: new Date() 
            }, {
                where: { correction_id: correctionId }
            });
        logger.info(`Attendance correction with ID ${correctionId} marked as deleted`);
        return true;
    }
}

export const attendanceCorrectionRepo = new AttendanceCorrectionRepository();