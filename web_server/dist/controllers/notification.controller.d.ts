import { Request, Response } from "express";
declare class NotificationsController {
    createNotify: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getAllNotify: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getNotifyByCompany: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getNotifyById: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getNewNotify: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getReadNotify: (req: Request, res: Response, next: import("express").NextFunction) => void;
    updateNotify: (req: Request, res: Response, next: import("express").NextFunction) => void;
    markAsRead: (req: Request, res: Response, next: import("express").NextFunction) => void;
    /**
         * Validate query parameters
         */
    private validateQueryParams;
}
declare const _default: NotificationsController;
export default _default;
//# sourceMappingURL=notification.controller.d.ts.map