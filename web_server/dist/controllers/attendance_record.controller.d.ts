import { Request, Response } from "express";
declare class AttendanceRecordController {
    createAttendanceRecord: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getAttendances: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getAttendanceRecordByCompany: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getAttendanceRecordById: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getAttendanceRecordByEmpId: (req: Request, res: Response, next: import("express").NextFunction) => void;
    clockOut: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getAttendanceRecordBySearchRangeDate: (req: Request, res: Response, next: import("express").NextFunction) => void;
    /**
    * Validate query parameters
    */
    private validateQueryParams;
}
declare const _default: AttendanceRecordController;
export default _default;
//# sourceMappingURL=attendance_record.controller.d.ts.map