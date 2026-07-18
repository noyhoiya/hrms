import { Request, Response } from "express";
export declare class employeeController {
    getAllEmployees: (req: Request, res: Response) => Promise<void>;
    getEmployeesByCompany: (req: Request, res: Response) => Promise<void>;
    getEmployeeById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    createEmployee: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    updateEmployee: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    deleteEmployee: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    /**
        * Validate query parameters
        */
    private validateQueryParams;
}
declare const _default: employeeController;
export default _default;
//# sourceMappingURL=employee.controller.d.ts.map