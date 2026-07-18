import { Request, Response } from "express";
declare class departmentController {
    createDepartment: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getDepartments: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getPositionsByCompany: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getDepartmentById: (req: Request, res: Response, next: import("express").NextFunction) => void;
    updateDepartment: (req: Request, res: Response, next: import("express").NextFunction) => void;
    /**
    * Validate query parameters
    */
    private validateQueryParams;
}
declare const _default: departmentController;
export default _default;
//# sourceMappingURL=department.controller.d.ts.map