import { leave_approver, leave_approverCreationAttributes } from '../models/leave_approver';
declare class LeaveApproverRepository {
    create(data: leave_approverCreationAttributes): Promise<leave_approver>;
    findById(id: number): Promise<leave_approver | null>;
    findByEmpID(employee_id: number): Promise<any[] | null>;
    findAll(searchText?: string, limit?: number, page?: number, year?: number, employeeId?: number, companyId?: number, getAllData?: boolean): Promise<{
        data: leave_approver[];
        total: number;
        currentPage: number | null;
        totalPages: number | null;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    }>;
    findApprover(department: number, approverOrder: number): Promise<any[] | null>;
    update(id: number, data: Partial<leave_approverCreationAttributes>): Promise<leave_approver | null>;
    delete(id: number): Promise<boolean>;
}
export declare const leaveApproverRepo: LeaveApproverRepository;
export {};
//# sourceMappingURL=leave_approver.repo.d.ts.map