import { departmentCreationAttributes } from '../models/department';
import { PaginationQuery } from '../interfaces/pagination';
declare class DepartmentService {
    create(data: departmentCreationAttributes): Promise<import("../models/department").department>;
    findAll(options?: PaginationQuery): Promise<any>;
    findById(id: number): Promise<any>;
    update(id: number, data: Partial<departmentCreationAttributes>): Promise<[affectedCount: number]>;
    delete(id: number): Promise<import("../models/department").department | undefined>;
}
declare const _default: DepartmentService;
export default _default;
//# sourceMappingURL=department.service.d.ts.map