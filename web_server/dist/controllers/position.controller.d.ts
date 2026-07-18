import { Request, Response } from 'express';
declare class PositionController {
    /**
     * GET /api/positions
     * ดึงข้อมูลตำแหน่งงานทั้งหมดพร้อมการกรองและค้นหา
     */
    getPositions: (req: Request, res: Response, next: import("express").NextFunction) => void;
    /**
     * GET /api/positions/:id
     * ดึงข้อมูลตำแหน่งงานตาม ID
     */
    getPositionById: (req: Request, res: Response, next: import("express").NextFunction) => void;
    /**
   * GET /api/positions/company/:companyId
   * ดึงข้อมูลตำแหน่งงานตาม Company ID
   */
    getPositionsByCompany: (req: Request, res: Response, next: import("express").NextFunction) => void;
    updatePosition: (req: Request, res: Response, next: import("express").NextFunction) => void;
    deletePosition: (req: Request, res: Response, next: import("express").NextFunction) => void;
    createPosition: (req: Request, res: Response, next: import("express").NextFunction) => void;
    /**
     * GET /api/positions/department/:departmentId
     * ดึงข้อมูลตำแหน่งงานตาม Department ID
     */
    getPositionsByDepartment: (req: Request, res: Response, next: import("express").NextFunction) => void;
    /**
   * Validate query parameters
   */
    private validateQueryParams;
}
declare const _default: PositionController;
export default _default;
//# sourceMappingURL=position.controller.d.ts.map