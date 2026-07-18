
import { leaveApproverRepo } from '../repositories/leave_approver.repo';
import { leave_approverCreationAttributes } from '../models/leave_approver';
import { PaginationQuery } from '../interfaces/pagination';
import { logger } from '../utils/logger';

class LeaveApproverService {
  async create(data: leave_approverCreationAttributes) {
    return await leaveApproverRepo.create(data);
  }

  async findAll(Options?: PaginationQuery) {
     const page = Options?.page || 1;
        const limit = Options?.limit || 10;
        const searchText = Options?.search || '';
        const year = Options?.year || 0;
        const employeeId = Options?.employeeId;
        const companyId = Options?.companyId;
        const getAllData = Options?.getAllData;
    
    
        const leave_approvers = await leaveApproverRepo.findAll(searchText, limit, page, year, employeeId, companyId, getAllData);
        if (!leave_approvers) {
          logger.error(`Leave Application not found`);
        }
        return leave_approvers;
  }

  async findById(id: number) {
    return await leaveApproverRepo.findById(id);
  }

  async findByEmpID(id: number) {
    return await leaveApproverRepo.findByEmpID(id);
  }

  async findApprover(departmentId: number, order: number) {
    return await leaveApproverRepo.findApprover(departmentId, order);
  }

  async update(id: number, data: Partial<leave_approverCreationAttributes>) {
    return await leaveApproverRepo.update(id, data);
  }

  async delete(id: number) {
    return await leaveApproverRepo.delete(id);
  }
}

export default new LeaveApproverService();
