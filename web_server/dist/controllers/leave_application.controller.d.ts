import { Request, Response } from 'express';
declare class LeaveApplicationController {
    createLeaveApplication: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getAllLeaveApplication: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getLeaveApplicationByCompany: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getLeaveApplicationById: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getLeaveApplicationByEmpId: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getStatusLeave: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getStatusLeaveByEmpId: (req: Request, res: Response, next: import("express").NextFunction) => void;
    updateLeaveApplication: (req: Request, res: Response, next: import("express").NextFunction) => void;
    /**
  * Validate query parameters
  */
    private validateQueryParams;
}
declare const _default: LeaveApplicationController;
export default _default;
//# sourceMappingURL=leave_application.controller.d.ts.map