"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendanceConfigRepo = exports.AttendanceConfigRepository = void 0;
const init_models_1 = require("../models/init-models");
const logger_1 = require("../utils/logger");
class AttendanceConfigRepository {
    async create(data) {
        try {
            const newAttendanceConfig = await init_models_1.db.attendance_config.create(data);
            logger_1.logger.info(`Attendance config created: ${JSON.stringify(newAttendanceConfig)}`);
            return newAttendanceConfig;
        }
        catch (error) {
            logger_1.logger.error('Error creating attendance config: ', error);
            throw error;
        }
    }
    async findById(id) {
        return await init_models_1.db.attendance_config.findOne({
            where: { con_id: id }
        });
    }
    async findByComId(id) {
        return await init_models_1.db.attendance_config.findOne({
            where: { company_id: id }
        });
    }
    async update(id, data) {
        const attendanceConfig = await this.findById(id);
        if (!attendanceConfig) {
            logger_1.logger.error(`attendance config with ID ${id} not found`);
            return null;
        }
        const updateAttendanceConfig = await attendanceConfig.update(data, {
            where: { con_id: id }
        });
        logger_1.logger.info(`attendance config updated: ${JSON.stringify(updateAttendanceConfig)}`);
        return updateAttendanceConfig;
    }
}
exports.AttendanceConfigRepository = AttendanceConfigRepository;
exports.AttendanceConfigRepo = new AttendanceConfigRepository();
//# sourceMappingURL=attendance_config.repo.js.map