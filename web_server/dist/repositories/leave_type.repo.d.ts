import { leave_type, leave_typeCreationAttributes } from '../models/leave_type';
export declare class LeaveTypeRepository {
    create(data: leave_typeCreationAttributes): Promise<leave_type>;
    findById(id: number): Promise<leave_type | null>;
    findAll(searchText?: string, limit?: number, page?: number, year?: number, companyId?: number, getAllData?: boolean): Promise<{
        data: leave_type[];
        total: number;
        currentPage: number | null;
        totalPages: number | null;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    }>;
    update(id: number, data: Partial<leave_typeCreationAttributes>): Promise<leave_type | null>;
    delete(id: number): Promise<boolean>;
}
export declare const leaveTypeRepo: LeaveTypeRepository;
//# sourceMappingURL=leave_type.repo.d.ts.map