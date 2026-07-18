import { AttendanceConfigRepo } from '../repositories/attendance_config.repo';
import { attendance_configCreationAttributes } from '../models/attendance_config';
import { logger } from '../utils/logger';

class AttendanceConfigService {
    async create(data: attendance_configCreationAttributes) {
        return await AttendanceConfigRepo.create(data);
    }

    async findById(id: number) {
        return await AttendanceConfigRepo.findById(id);
    }

    async findByComId(id: number) {
        return await AttendanceConfigRepo.findByComId(id);
    }

    async update(id: number, data: Partial<attendance_configCreationAttributes>) {
        return await AttendanceConfigRepo.update(id, data);
    }
}

export default new AttendanceConfigService();