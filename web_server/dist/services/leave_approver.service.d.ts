import { leave_approverCreationAttributes } from '../models/leave_approver';
import { PaginationQuery } from '../interfaces/pagination';
declare class LeaveApproverService {
    create(data: leave_approverCreationAttributes): Promise<import("../models/leave_approver").leave_approver>;
    findAll(Options?: PaginationQuery): Promise<{
        data: import("../models/leave_approver").leave_approver[];
        total: number;
        currentPage: number | null;
        totalPages: number | null;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    }>;
    findById(id: number): Promise<import("../models/leave_approver").leave_approver | null>;
    findByEmpID(id: number): Promise<any[] | null>;
    findApprover(departmentId: number, order: number): Promise<any[] | null>;
    update(id: number, data: Partial<leave_approverCreationAttributes>): Promise<import("../models/leave_approver").leave_approver | null>;
    delete(id: number): Promise<boolean>;
}
declare const _default: LeaveApproverService;
export default _default;
//# sourceMappingURL=leave_approver.service.d.ts.map