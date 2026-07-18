"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.attendanceCorrectionRepo = exports.AttendanceCorrectionRepository = void 0;
const init_models_1 = require("../models/init-models");
const logger_1 = require("../utils/logger");
class AttendanceCorrectionRepository {
    async create(data) {
        try {
            const newCorrection = await init_models_1.db.attendance_correction.create(data);
            logger_1.logger.info(`Attendance correction created: ${JSON.stringify(newCorrection)}`);
            return newCorrection;
        }
        catch (error) {
            logger_1.logger.error(`Error creating attendance correction: `, error);
            throw error;
        }
    }
    async findById(correctionId) {
        return await init_models_1.db.attendance_correction.findByPk(correctionId);
    }
    async findAll(employeeId, limit, page) {
        const parsedLimit = parseInt(String(limit), 10) || 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = (parsedPage - 1) * parsedLimit;
        try {
            const { count, rows } = await init_models_1.db.attendance_correction.findAndCountAll({
                where: { employee_id: employeeId },
                limit: parsedLimit,
                offset: offset
            });
            return {
                data: rows,
                total: count,
                currentPage: parsedPage,
            };
        }
        catch (error) {
            logger_1.logger.error(`Error finding attendance corrections: ${error}`);
            throw error;
        }
    }
    async update(correctionId, data) {
        const correction = await this.findById(correctionId);
        if (!correction) {
            logger_1.logger.error(`Attendance correction with ID ${correctionId} not found`);
            return null;
        }
        const updatedCorrection = await init_models_1.db.attendance_correction.update(data, {
            where: { correction_id: correctionId }
        });
        logger_1.logger.info(`Attendance correction updated: ${JSON.stringify(updatedCorrection)}`);
        return updatedCorrection;
    }
    async delete(correctionId) {
        const correction = await this.findById(correctionId);
        if (!correction) {
            logger_1.logger.error(`Attendance correction with ID ${correctionId} not found`);
            return null;
        }
        await init_models_1.db.attendance_correction.update({
            is_deleted: 1,
            updated_at: new Date()
        }, {
            where: { correction_id: correctionId }
        });
        logger_1.logger.info(`Attendance correction with ID ${correctionId} marked as deleted`);
        return true;
    }
}
exports.AttendanceCorrectionRepository = AttendanceCorrectionRepository;
exports.attendanceCorrectionRepo = new AttendanceCorrectionRepository();
//# sourceMappingURL=attendance_correction.repo.js.map