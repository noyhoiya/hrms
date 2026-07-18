import { department } from './../models/department';
import { IDepartment } from '../interfaces/department';
export declare class departmentRepository {
    createDepartment(departmentData: IDepartment): Promise<department>;
    findDepartmentById(departmentId: number): Promise<department | null>;
    findAllDepartments(searchText?: string, limit?: number, page?: number, year?: number, companyId?: number, getAllData?: boolean): Promise<{
        data: department[];
        total: number;
        currentPage: number | null;
        totalPages: number | null;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    }>;
    updateDepartment(departmentId: number, departmentData: IDepartment): Promise<[affectedCount: number]>;
    deleteDepartment(departmentId: number): Promise<department | undefined>;
}
export declare const departmentRepo: departmentRepository;
//# sourceMappingURL=department.repo.d.ts.map