"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.employeeLeaveBalanceRepo = exports.EmployeeLeaveBalanceRepository = void 0;
const init_models_1 = require("../models/init-models");
const logger_1 = require("../utils/logger");
class EmployeeLeaveBalanceRepository {
    async create(data) {
        try {
            const newLeaveBalance = await init_models_1.db.employee_leave_balance.create(data);
            logger_1.logger.info(`Employee leave balance created: ${JSON.stringify(newLeaveBalance)}`);
            return newLeaveBalance;
        }
        catch (error) {
            logger_1.logger.error(`Error creating employee leave balance: `, error);
            throw error;
        }
    }
    async findById(balanceId) {
        return await init_models_1.db.employee_leave_balance.findByPk(balanceId);
    }
    async findAll(employeeId, limit, page) {
        const parsedLimit = parseInt(String(limit), 10) || 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = (parsedPage - 1) * parsedLimit;
        try {
            const { count, rows } = await init_models_1.db.employee_leave_balance.findAndCountAll({
                where: { employee_id: employeeId },
                limit: parsedLimit,
                offset: offset
            });
            return {
                data: rows,
                total: count,
                currentPage: parsedPage,
            };
        }
        catch (error) {
            logger_1.logger.error(`Error finding employee leave balances: ${error}`);
            throw error;
        }
    }
    async update(balanceId, data) {
        const leaveBalance = await this.findById(balanceId);
        if (!leaveBalance) {
            logger_1.logger.error(`Employee leave balance with ID ${balanceId} not found`);
            return null;
        }
        const updatedLeaveBalance = await init_models_1.db.employee_leave_balance.update(data, {
            where: { balance_id: balanceId }
        });
        logger_1.logger.info(`Employee leave balance updated: ${JSON.stringify(updatedLeaveBalance)}`);
        return updatedLeaveBalance;
    }
    async delete(balanceId) {
        const leaveBalance = await this.findById(balanceId);
        if (!leaveBalance) {
            logger_1.logger.error(`Employee leave balance with ID ${balanceId} not found`);
            return null;
        }
        await init_models_1.db.employee_leave_balance.destroy();
        logger_1.logger.info(`Employee leave balance with ID ${balanceId} deleted`);
        return true;
    }
}
exports.EmployeeLeaveBalanceRepository = EmployeeLeaveBalanceRepository;
exports.employeeLeaveBalanceRepo = new EmployeeLeaveBalanceRepository();
//# sourceMappingURL=employee_leave_balance.repo.js.map