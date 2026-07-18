import { IAttendance_correction } from '../interfaces/attendance_correction';
export declare class AttendanceCorrectionRepository {
    create(data: IAttendance_correction): Promise<import("../models/attendance_correction").attendance_correction>;
    findById(correctionId: number): Promise<import("../models/attendance_correction").attendance_correction | null>;
    findAll(employeeId: number, limit: number, page: number): Promise<{
        data: import("../models/attendance_correction").attendance_correction[];
        total: number;
        currentPage: number;
    }>;
    update(correctionId: number, data: IAttendance_correction): Promise<[affectedCount: number] | null>;
    delete(correctionId: number): Promise<true | null>;
}
export declare const attendanceCorrectionRepo: AttendanceCorrectionRepository;
//# sourceMappingURL=attendance_correction.repo.d.ts.map