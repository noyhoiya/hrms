import { leave_application_approver, leave_application_approverCreationAttributes } from '../models/leave_application_approver';
declare class LeaveApplicationApproverRepository {
    create(data: leave_application_approverCreationAttributes | leave_application_approverCreationAttributes[]): Promise<leave_application_approver | leave_application_approver[]>;
    notifyApprover(appId: number, approverEmail: string, applicantName: string, reason: string): Promise<import("nodemailer/lib/smtp-transport").SentMessageInfo>;
    notifyApplicantApproved(toEmail: string, applicantName: string, reason: string, start?: string, end?: string): Promise<import("nodemailer/lib/smtp-transport").SentMessageInfo>;
    notifyApplicantRejected(toEmail: string, applicantName: string, reason: string, rejectionReason: string): Promise<import("nodemailer/lib/smtp-transport").SentMessageInfo>;
    createFromLeaveApplication(application_id: number): Promise<leave_application_approver[]>;
    updateStatusAndNotifyNext(application_id: number, approver_id: number, status: 'Approved' | 'Rejected', rejection_reason?: string): Promise<any>;
    findAll(searchText?: string, limit?: number, page?: number, year?: number, employeeId?: number, companyId?: number, getAllData?: boolean): Promise<{
        data: object[];
        total: any;
        currentPage: number | null;
        totalPages: number | null;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    }>;
    findById(id: number): Promise<leave_application_approver | null>;
    findByApplicationId(application_id: number, approver_id: number): Promise<leave_application_approver | null>;
    update(id: number, data: Partial<leave_application_approverCreationAttributes>): Promise<leave_application_approver | null>;
}
declare const _default: LeaveApplicationApproverRepository;
export default _default;
//# sourceMappingURL=leave_application_approver.repo.d.ts.map