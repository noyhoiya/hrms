import { leave_application, leave_applicationCreationAttributes } from '../models/leave_application';
declare class LeaveApplicationRepository {
    create(data: leave_applicationCreationAttributes): Promise<leave_application>;
    findAll(searchText?: string, limit?: number, page?: number, year?: number, employeeId?: number, companyId?: number, getAllData?: boolean): Promise<{
        data: leave_application[];
        total: number;
        currentPage: number | null;
        totalPages: number | null;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    }>;
    findById(id: number): Promise<leave_application | null>;
    update(id: number, data: Partial<leave_applicationCreationAttributes>): Promise<leave_application | null>;
    delete(id: number): Promise<boolean>;
    statusApplication(employee_Id?: number, application_Id?: number, company_Id?: number, getAllData?: boolean): Promise<object[]>;
}
declare const _default: LeaveApplicationRepository;
export default _default;
//# sourceMappingURL=leave_application.repo.d.ts.map