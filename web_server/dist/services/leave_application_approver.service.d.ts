import { PaginationQuery } from "../interfaces/pagination";
import { leave_application_approverCreationAttributes } from "../models/leave_application_approver";
declare class LeaveApplicationApproverService {
    create(data: leave_application_approverCreationAttributes): Promise<import("../models/leave_application_approver").leave_application_approver | import("../models/leave_application_approver").leave_application_approver[]>;
    findAll(Options?: PaginationQuery): Promise<{
        data: object[];
        total: any;
        currentPage: number | null;
        totalPages: number | null;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    }>;
    findById(id: number): Promise<import("../models/leave_application_approver").leave_application_approver | null>;
    findByApplicationId(application_id: number, approver_id: number): Promise<import("../models/leave_application_approver").leave_application_approver | null>;
    update(id: number, data: Partial<leave_application_approverCreationAttributes>): Promise<import("../models/leave_application_approver").leave_application_approver | null>;
    updateStatusAndNotifyNext(app_id: number, approve_id: number, status: 'Approved' | 'Rejected', reason: string): Promise<any>;
}
declare const _default: LeaveApplicationApproverService;
export default _default;
//# sourceMappingURL=leave_application_approver.service.d.ts.map