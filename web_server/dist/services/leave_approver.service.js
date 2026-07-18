"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const leave_approver_repo_1 = require("../repositories/leave_approver.repo");
const logger_1 = require("../utils/logger");
class LeaveApproverService {
    async create(data) {
        return await leave_approver_repo_1.leaveApproverRepo.create(data);
    }
    async findAll(Options) {
        const page = Options?.page || 1;
        const limit = Options?.limit || 10;
        const searchText = Options?.search || '';
        const year = Options?.year || 0;
        const employeeId = Options?.employeeId;
        const companyId = Options?.companyId;
        const getAllData = Options?.getAllData;
        const leave_approvers = await leave_approver_repo_1.leaveApproverRepo.findAll(searchText, limit, page, year, employeeId, companyId, getAllData);
        if (!leave_approvers) {
            logger_1.logger.error(`Leave Application not found`);
        }
        return leave_approvers;
    }
    async findById(id) {
        return await leave_approver_repo_1.leaveApproverRepo.findById(id);
    }
    async findByEmpID(id) {
        return await leave_approver_repo_1.leaveApproverRepo.findByEmpID(id);
    }
    async findApprover(departmentId, order) {
        return await leave_approver_repo_1.leaveApproverRepo.findApprover(departmentId, order);
    }
    async update(id, data) {
        return await leave_approver_repo_1.leaveApproverRepo.update(id, data);
    }
    async delete(id) {
        return await leave_approver_repo_1.leaveApproverRepo.delete(id);
    }
}
exports.default = new LeaveApproverService();
//# sourceMappingURL=leave_approver.service.js.map