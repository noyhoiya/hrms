"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const leave_application_repo_1 = __importDefault(require("../repositories/leave_application.repo"));
const logger_1 = require("../utils/logger");
// import { IFindOptions } from '../interfaces/pagination';
class LeaveApplicationService {
    async create(data) {
        return await leave_application_repo_1.default.create(data);
    }
    async findAll(Options) {
        const page = Options?.page || 1;
        const limit = Options?.limit || 10;
        const searchText = Options?.search || '';
        const year = Options?.year || 0;
        const employeeId = Options?.employeeId;
        const companyId = Options?.companyId;
        const getAllData = Options?.getAllData;
        const leave_applications = await leave_application_repo_1.default.findAll(searchText, limit, page, year, employeeId, companyId, getAllData);
        if (!leave_applications) {
            logger_1.logger.error(`Leave Application not found`);
        }
        return leave_applications;
    }
    async findById(id) {
        return await leave_application_repo_1.default.findById(id);
    }
    async update(id, data) {
        return await leave_application_repo_1.default.update(id, data);
    }
    async delete(id) {
        return await leave_application_repo_1.default.delete(id);
    }
    async statusApplication(Options) {
        const employeeId = Options?.employeeId;
        const applicationId = Options?.applicationId;
        const companyId = Options?.companyId;
        const getAllData = Options?.getAllData;
        const StatusApplication = await leave_application_repo_1.default.statusApplication(employeeId, applicationId, companyId, getAllData);
        if (!StatusApplication) {
            logger_1.logger.error(`Status Application not found`);
        }
        return StatusApplication;
    }
}
exports.default = new LeaveApplicationService();
//# sourceMappingURL=leave_application.service.js.map