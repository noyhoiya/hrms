import { Request, Response } from "express";
declare class UserController {
    getUsers: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getMe: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getUserById: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getUserByEmpId: (req: Request, res: Response, next: import("express").NextFunction) => void;
    createUser: (req: Request, res: Response, next: import("express").NextFunction) => void;
    updateUser: (req: Request, res: Response, next: import("express").NextFunction) => void;
    changePassword: (req: Request, res: Response, next: import("express").NextFunction) => void;
}
declare const _default: UserController;
export default _default;
//# sourceMappingURL=user.controller.d.ts.map