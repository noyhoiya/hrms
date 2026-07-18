import { Request, Response } from 'express';
declare class LeaveApproverController {
    createLeaveApprover: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getAllLeaveApprover: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getLeaveApproverByCompany: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getLeaveApproverById: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getLeaveApproveByEmpId: (req: Request, res: Response, next: import("express").NextFunction) => void;
    updateLeaveApprove: (req: Request, res: Response, next: import("express").NextFunction) => void;
    isDeleteLeaveApprove: (req: Request, res: Response, next: import("express").NextFunction) => void;
    /**
    * Validate query parameters
    */
    private validateQueryParams;
}
declare const _default: LeaveApproverController;
export default _default;
//# sourceMappingURL=leave_approver.controller.d.ts.map