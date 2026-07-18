
import { db } from "../models/init-models";
import { logger } from "../utils/logger";
import { Op } from 'sequelize';

export class EmployeeLeaveBalanceRepository {
    async create(data: any) {
        try {
            const newLeaveBalance = await db.employee_leave_balance.create(data);
            logger.info(`Employee leave balance created: ${JSON.stringify(newLeaveBalance)}`);
            return newLeaveBalance;
        } catch (error) {
            logger.error(`Error creating employee leave balance: `, error);
            throw error;
        }
    }

    async findById(balanceId: number) {
        return await db.employee_leave_balance.findByPk(balanceId);
    }

    async findAll(employeeId: number, limit: number, page: number) {
        const parsedLimit = parseInt(String(limit), 10) || 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = (parsedPage - 1) * parsedLimit;

        try {
            const { count, rows } = await db.employee_leave_balance.findAndCountAll({
                where: { employee_id: employeeId },
                limit: parsedLimit,
                offset: offset
            });
            return {
                data: rows,
                total: count,
                currentPage: parsedPage,
            };
        } catch (error) {
            logger.error(`Error finding employee leave balances: ${error}`);
            throw error;
        }
    }

    async update(balanceId: number, data: any) {
        const leaveBalance = await this.findById(balanceId);
        if (!leaveBalance) {
            logger.error(`Employee leave balance with ID ${balanceId} not found`);
            return null;
        }

        const updatedLeaveBalance = await db.employee_leave_balance.update(data, 
            {
                where: { balance_id: balanceId }
            }
        );
        logger.info(`Employee leave balance updated: ${JSON.stringify(updatedLeaveBalance)}`);
        return updatedLeaveBalance;
    }

    async delete(balanceId: number) {
        const leaveBalance = await this.findById(balanceId);
        if (!leaveBalance) {
            logger.error(`Employee leave balance with ID ${balanceId} not found`);
            return null;
        }

        await db.employee_leave_balance.destroy();
        logger.info(`Employee leave balance with ID ${balanceId} deleted`);
        return true;
    }
}

export const employeeLeaveBalanceRepo = new EmployeeLeaveBalanceRepository();
