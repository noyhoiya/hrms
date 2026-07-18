"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.employeeSalaryRepo = exports.EmployeeSalaryRepository = void 0;
const init_models_1 = require("../models/init-models");
const logger_1 = require("../utils/logger");
class EmployeeSalaryRepository {
    async create(data) {
        try {
            const newSalary = await init_models_1.db.employee_salary.create(data);
            logger_1.logger.info(`Employee salary created: ${JSON.stringify(newSalary)}`);
            return newSalary;
        }
        catch (error) {
            logger_1.logger.error(`Error creating employee salary: `, error);
            throw error;
        }
    }
    async findById(salaryId) {
        return await init_models_1.db.employee_salary.findByPk(salaryId);
    }
    async findAll(employeeId, limit, page) {
        const parsedLimit = parseInt(String(limit), 10) || 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = (parsedPage - 1) * parsedLimit;
        try {
            const { count, rows } = await init_models_1.db.employee_salary.findAndCountAll({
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
            logger_1.logger.error(`Error finding employee salaries: ${error}`);
            throw error;
        }
    }
    async update(salaryId, data) {
        const salary = await this.findById(salaryId);
        if (!salary) {
            logger_1.logger.error(`Employee salary with ID ${salaryId} not found`);
            return null;
        }
        const updatedSalary = await init_models_1.db.employee_salary.update(data, {
            where: { salary_id: salaryId }
        });
        logger_1.logger.info(`Employee salary updated: ${JSON.stringify(updatedSalary)}`);
        return updatedSalary;
    }
    async delete(salaryId) {
        const salary = await this.findById(salaryId);
        if (!salary) {
            logger_1.logger.error(`Employee salary with ID ${salaryId} not found`);
            return null;
        }
        await init_models_1.db.employee_salary.destroy();
        logger_1.logger.info(`Employee salary with ID ${salaryId} deleted`);
        return true;
    }
}
exports.EmployeeSalaryRepository = EmployeeSalaryRepository;
exports.employeeSalaryRepo = new EmployeeSalaryRepository();
//# sourceMappingURL=employee_salary.repo.js.map