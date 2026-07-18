"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const leave_application_approver_repo_1 = __importDefault(require("../repositories/leave_application_approver.repo"));
// import sendMail from "./sendmail.service";
const logger_1 = require("../utils/logger");
class LeaveApplicationApproverService {
    async create(data) {
        return await leave_application_approver_repo_1.default.create(data);
    }
    async findAll(Options) {
        const page = Options?.page || 1;
        const limit = Options?.limit || 10;
        const searchText = Options?.search || '';
        const year = Options?.year || 0;
        const employeeId = Options?.employeeId;
        const companyId = Options?.companyId;
        const getAllData = Options?.getAllData;
        const leave_application_approvers = await leave_application_approver_repo_1.default.findAll(searchText, limit, page, year, employeeId, companyId, getAllData);
        if (!leave_application_approvers) {
            logger_1.logger.error(`Leave Application approver not found`);
        }
        // sendMail('khanxay.y@ssbmicrofinance.com', 'khanxay', 'password');
        return leave_application_approvers;
    }
    async findById(id) {
        return await leave_application_approver_repo_1.default.findById(id);
    }
    async findByApplicationId(application_id, approver_id) {
        return await leave_application_approver_repo_1.default.findByApplicationId(application_id, approver_id);
    }
    async update(id, data) {
        return await leave_application_approver_repo_1.default.update(id, data);
    }
    async updateStatusAndNotifyNext(app_id, approve_id, status, reason) {
        return await leave_application_approver_repo_1.default.updateStatusAndNotifyNext(app_id, approve_id, status, reason);
    }
}
exports.default = new LeaveApplicationApproverService();
//# sourceMappingURL=leave_application_approver.service.js.map