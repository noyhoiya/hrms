export declare class EmployeeSalaryRepository {
    create(data: any): Promise<import("../models/employee_salary").employee_salary>;
    findById(salaryId: number): Promise<import("../models/employee_salary").employee_salary | null>;
    findAll(employeeId: number, limit: number, page: number): Promise<{
        data: import("../models/employee_salary").employee_salary[];
        total: number;
        currentPage: number;
    }>;
    update(salaryId: number, data: any): Promise<[affectedCount: number] | null>;
    delete(salaryId: number): Promise<true | null>;
}
export declare const employeeSalaryRepo: EmployeeSalaryRepository;
//# sourceMappingURL=employee_salary.repo.d.ts.map