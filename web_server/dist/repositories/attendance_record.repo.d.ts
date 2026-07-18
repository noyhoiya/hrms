import { IAttendanceRecord } from "../interfaces/attendance_record";
export declare class AttendanceRecordRepository {
    createRecord(attendanceData: IAttendanceRecord): Promise<import("../models/attendance_record").attendance_record>;
    findRecordById(recordId: number): Promise<import("../models/attendance_record").attendance_record | null>;
    findRecordByEmployeeAndDate(id: number, searchDate: string): Promise<import("../models/attendance_record").attendance_record | null>;
    findRecordByEmployee(id: number): Promise<import("../models/attendance_record").attendance_record[]>;
    findAllRecord(searchText?: string, limit?: number, page?: number, year?: number, companyId?: number, getAllData?: boolean): Promise<{
        data: import("../models/attendance_record").attendance_record[];
        total: number;
        currentPage: number | null;
        totalPages: number | null;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    }>;
    private buildSearchConditions;
    private formatSearchDate;
    private isValidYear;
    findRecordsByEmployeeAndDateRange(startDate?: string, endDate?: string): Promise<object[]>;
    updateRecord(recordId: number, attendanceData: IAttendanceRecord): Promise<[affectedCount: number]>;
    deleteRecord(recordId: number): Promise<[affectedCount: number]>;
}
export declare const attendanceRecordRepo: AttendanceRecordRepository;
//# sourceMappingURL=attendance_record.repo.d.ts.map