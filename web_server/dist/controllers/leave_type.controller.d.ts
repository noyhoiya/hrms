import { Request, Response } from 'express';
declare class leaveTypeController {
    createLeaveType: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getLeaveTypes: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getLeaveTypeByCompany: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getLeaveTypeById: (req: Request, res: Response, next: import("express").NextFunction) => void;
    updateLeaveType: (req: Request, res: Response, next: import("express").NextFunction) => void;
    /**
    * Validate query parameters
    */
    private validateQueryParams;
}
declare const _default: leaveTypeController;
export default _default;
//# sourceMappingURL=leave_type.controller.d.ts.map