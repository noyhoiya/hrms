import { Request, Response } from "express";
declare class LeaveApplicationApproverController {
    createLeaveApplicationApprover: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getAllLeaveApplicationApprover: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getLeaveApplicationApproverByCompany: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getLeaveApplicationApproverById: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getLeaveApplicationApproverByApplicationId: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getLeaveApplicationApproverByEmpId: (req: Request, res: Response, next: import("express").NextFunction) => void;
    updateLeaveApplicationApprover: (req: Request, res: Response, next: import("express").NextFunction) => void;
    /**
       * Validate query parameters
       */
    private validateQueryParams;
}
declare const _default: LeaveApplicationApproverController;
export default _default;
//# sourceMappingURL=leave_application_approver.controller.d.ts.map