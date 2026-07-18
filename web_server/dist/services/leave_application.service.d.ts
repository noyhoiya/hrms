import { PaginationQuery } from './../interfaces/pagination';
import { leave_applicationCreationAttributes } from '../models/leave_application';
declare class LeaveApplicationService {
    create(data: leave_applicationCreationAttributes): Promise<import("../models/leave_application").leave_application>;
    findAll(Options?: PaginationQuery): Promise<{
        data: import("../models/leave_application").leave_application[];
        total: number;
        currentPage: number | null;
        totalPages: number | null;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    }>;
    findById(id: number): Promise<import("../models/leave_application").leave_application | null>;
    update(id: number, data: Partial<leave_applicationCreationAttributes>): Promise<import("../models/leave_application").leave_application | null>;
    delete(id: number): Promise<boolean>;
    statusApplication(Options?: PaginationQuery): Promise<object[]>;
}
declare const _default: LeaveApplicationService;
export default _default;
//# sourceMappingURL=leave_application.service.d.ts.map