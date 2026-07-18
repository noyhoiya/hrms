export declare class EmployeeRepository {
    createEmployee(employeeData: any): Promise<import("../models/employee").employee>;
    findEmployeeById(employeeId: number): Promise<import("../models/employee").employee | null>;
    findEmployeeByEmail(email: string): Promise<import("../models/employee").employee | null>;
    findAllEmployees(searchText?: string, limit?: number, page?: number, year?: number, companyId?: number, getAllData?: boolean): Promise<{
        data: import("../models/employee").employee[];
        total: number;
        currentPage: number | null;
        totalPages: number | null;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    }>;
    updateEmployee(employeeId: number, employeeData: any): Promise<[affectedCount: number]>;
    deleteEmployee(employeeId: number): Promise<[affectedCount: number] | null>;
}
export declare const employeeRepo: EmployeeRepository;
//# sourceMappingURL=employee.repo.d.ts.map