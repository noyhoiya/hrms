import { PaginationQuery } from "../interfaces/pagination";
import leave_application_approverRepo from "../repositories/leave_application_approver.repo";
import { leave_application_approverCreationAttributes } from "../models/leave_application_approver";
// import sendMail from "./sendmail.service";
import { logger } from "../utils/logger";

class LeaveApplicationApproverService {
  async create(data: leave_application_approverCreationAttributes) {
    return await leave_application_approverRepo.create(data);
  }
  async findAll(Options?: PaginationQuery) {
    const page = Options?.page || 1;
    const limit = Options?.limit || 10;
    const searchText = Options?.search || '';
    const year = Options?.year || 0;
    const employeeId = Options?.employeeId;
    const companyId = Options?.companyId;
    const getAllData = Options?.getAllData;


    const leave_application_approvers = await leave_application_approverRepo.findAll(searchText, limit, page, year, employeeId, companyId, getAllData);
    if (!leave_application_approvers) {
      logger.error(`Leave Application approver not found`);
    }
    // sendMail('khanxay.y@ssbmicrofinance.com', 'khanxay', 'password');
    return leave_application_approvers;
  }

  async findById(id: number) {
    return await leave_application_approverRepo.findById(id);
  }
  async findByApplicationId(application_id: number, approver_id: number) {
    return await leave_application_approverRepo.findByApplicationId(application_id, approver_id);
  }

  async update(id: number, data: Partial<leave_application_approverCreationAttributes>) {
    return await leave_application_approverRepo.update(id, data);
  }

  async updateStatusAndNotifyNext(app_id: number, approve_id: number, status: 'Approved' | 'Rejected', reason: string) {
    return await leave_application_approverRepo.updateStatusAndNotifyNext(app_id, approve_id, status, reason);
  }
}

export default new LeaveApplicationApproverService();