"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const attendance_config_repo_1 = require("../repositories/attendance_config.repo");
class AttendanceConfigService {
    async create(data) {
        return await attendance_config_repo_1.AttendanceConfigRepo.create(data);
    }
    async findById(id) {
        return await attendance_config_repo_1.AttendanceConfigRepo.findById(id);
    }
    async findByComId(id) {
        return await attendance_config_repo_1.AttendanceConfigRepo.findByComId(id);
    }
    async update(id, data) {
        return await attendance_config_repo_1.AttendanceConfigRepo.update(id, data);
    }
}
exports.default = new AttendanceConfigService();
//# sourceMappingURL=attendance_config.service.js.map