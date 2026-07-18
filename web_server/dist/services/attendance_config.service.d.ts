import { attendance_configCreationAttributes } from '../models/attendance_config';
declare class AttendanceConfigService {
    create(data: attendance_configCreationAttributes): Promise<import("../models/attendance_config").attendance_config>;
    findById(id: number): Promise<import("../models/attendance_config").attendance_config | null>;
    findByComId(id: number): Promise<import("../models/attendance_config").attendance_config | null>;
    update(id: number, data: Partial<attendance_configCreationAttributes>): Promise<import("../models/attendance_config").attendance_config | null>;
}
declare const _default: AttendanceConfigService;
export default _default;
//# sourceMappingURL=attendance_config.service.d.ts.map