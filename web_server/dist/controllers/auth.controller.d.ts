import { Request, Response } from 'express';
declare const _default: {
    login(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    refreshToken(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    logout(req: Request, res: Response): Promise<void>;
};
export default _default;
//# sourceMappingURL=auth.controller.d.ts.map