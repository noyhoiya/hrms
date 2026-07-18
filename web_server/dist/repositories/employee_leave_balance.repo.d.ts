export declare class EmployeeLeaveBalanceRepository {
    create(data: any): Promise<import("../models/employee_leave_balance").employee_leave_balance>;
    findById(balanceId: number): Promise<import("../models/employee_leave_balance").employee_leave_balance | null>;
    findAll(employeeId: number, limit: number, page: number): Promise<{
        data: import("../models/employee_leave_balance").employee_leave_balance[];
        total: number;
        currentPage: number;
    }>;
    update(balanceId: number, data: any): Promise<[affectedCount: number] | null>;
    delete(balanceId: number): Promise<true | null>;
}
export declare const employeeLeaveBalanceRepo: EmployeeLeaveBalanceRepository;
//# sourceMappingURL=employee_leave_balance.repo.d.ts.map