import { attendance_config, attendance_configCreationAttributes } from "../models/attendance_config";
export declare class AttendanceConfigRepository {
    create(data: attendance_configCreationAttributes): Promise<attendance_config>;
    findById(id: number): Promise<attendance_config | null>;
    findByComId(id: number): Promise<attendance_config | null>;
    update(id: number, data: Partial<attendance_configCreationAttributes>): Promise<attendance_config | null>;
}
export declare const AttendanceConfigRepo: AttendanceConfigRepository;
//# sourceMappingURL=attendance_config.repo.d.ts.map