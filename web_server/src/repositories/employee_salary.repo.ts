
import { db } from "../models/init-models";
import { logger } from "../utils/logger";
import { Op, where } from 'sequelize';

export class EmployeeSalaryRepository {
    async create(data: any) {
        try {
            const newSalary = await db.employee_salary.create(data);
            logger.info(`Employee salary created: ${JSON.stringify(newSalary)}`);
            return newSalary;
        } catch (error) {
            logger.error(`Error creating employee salary: `, error);
            throw error;
        }
    }

    async findById(salaryId: number) {
        return await db.employee_salary.findByPk(salaryId);
    }

    async findAll(employeeId: number, limit: number, page: number) {
        const parsedLimit = parseInt(String(limit), 10) || 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = (parsedPage - 1) * parsedLimit;

        try {
            const { count, rows } = await db.employee_salary.findAndCountAll({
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
            logger.error(`Error finding employee salaries: ${error}`);
            throw error;
        }
    }

    async update(salaryId: number, data: any) {
        const salary = await this.findById(salaryId);
        if (!salary) {
            logger.error(`Employee salary with ID ${salaryId} not found`);
            return null;
        }

        const updatedSalary = await db.employee_salary.update(data, {
            where: { salary_id: salaryId }
        });
        logger.info(`Employee salary updated: ${JSON.stringify(updatedSalary)}`);
        return updatedSalary;
    }

    async delete(salaryId: number) {
        const salary = await this.findById(salaryId);
        if (!salary) {
            logger.error(`Employee salary with ID ${salaryId} not found`);
            return null;
        }

        await db.employee_salary.destroy();
        logger.info(`Employee salary with ID ${salaryId} deleted`);
        return true;
    }
}

export const employeeSalaryRepo = new EmployeeSalaryRepository();
