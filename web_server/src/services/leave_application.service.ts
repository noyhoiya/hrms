import { PaginationQuery } from './../interfaces/pagination';

import leaveApplicationRepo from '../repositories/leave_application.repo';
import { leave_applicationCreationAttributes } from '../models/leave_application';
import { logger } from '../utils/logger';

// import { IFindOptions } from '../interfaces/pagination';

class LeaveApplicationService {
  async create(data: leave_applicationCreationAttributes) {
    return await leaveApplicationRepo.create(data);
  }

  async findAll(Options?: PaginationQuery) {
    const page = Options?.page || 1;
    const limit = Options?.limit || 10;
    const searchText = Options?.search || '';
    const year = Options?.year || 0;
    const employeeId = Options?.employeeId;
    const companyId = Options?.companyId;
    const getAllData = Options?.getAllData;


    const leave_applications = await leaveApplicationRepo.findAll(searchText, limit, page, year, employeeId, companyId, getAllData);
    if (!leave_applications) {
      logger.error(`Leave Application not found`);
    }
    return leave_applications;
  }

  async findById(id: number) {
    return await leaveApplicationRepo.findById(id);
  }
  async update(id: number, data: Partial<leave_applicationCreationAttributes>) {
    return await leaveApplicationRepo.update(id, data);
  }

  async delete(id: number) {
    return await leaveApplicationRepo.delete(id);
  }

  async statusApplication(Options?: PaginationQuery) {
    const employeeId = Options?.employeeId;
    const applicationId = Options?.applicationId;
    const companyId = Options?.companyId;
    const getAllData = Options?.getAllData;

    const StatusApplication = await leaveApplicationRepo.statusApplication(employeeId, applicationId, companyId, getAllData);
    if (!StatusApplication) {
      logger.error(`Status Application not found`);
    }
    return StatusApplication;
  }
}

export default new LeaveApplicationService();
