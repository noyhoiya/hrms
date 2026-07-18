"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.employeeRepo = exports.EmployeeRepository = void 0;
const init_models_1 = require("../models/init-models");
const logger_1 = require("../utils/logger");
const sequelize_1 = require("sequelize");
class EmployeeRepository {
    async createEmployee(employeeData) {
        const allMember = await init_models_1.db.employee.count();
        let nextNumber = 1;
        nextNumber = allMember > 0 ? allMember + 1 : 1;
        console.log('this employee data is ========', employeeData);
        return await init_models_1.db.employee.create({
            ...employeeData,
            employee_code: `s${nextNumber}` // Example of generating a unique employee code
        });
    }
    async findEmployeeById(employeeId) {
        return await init_models_1.db.employee.findOne({
            where: {
                employee_id: employeeId,
                status: 'Active'
            }
        });
    }
    async findEmployeeByEmail(email) {
        return await init_models_1.db.employee.findOne({
            where: {
                email,
                status: 'Active'
            }
        });
    }
    async findAllEmployees(searchText, limit, page, year, companyId, getAllData) {
        const parsedLimit = getAllData ? undefined : parseInt(String(limit), 10) || 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit;
        const whereOptions = {
            status: 'Active'
        };
        let formatedSearchText = null;
        if (searchText) {
            whereOptions[sequelize_1.Op.or] = [
                { first_name: { [sequelize_1.Op.like]: `%${searchText}%` } },
                { last_name: { [sequelize_1.Op.like]: `%${searchText}%` } },
                { email: { [sequelize_1.Op.like]: `%${searchText}%` } },
                { phone: { [sequelize_1.Op.like]: `%${searchText}%` } },
                { address: { [sequelize_1.Op.like]: `%${searchText}%` } },
            ];
            if (/\d{2}\/\d{2}\/\d{4}/.test(searchText)) {
                const [day, month, year] = searchText.split('/');
                formatedSearchText = `${year}-${month}-${day}`;
                whereOptions[sequelize_1.Op.or].push(sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('DATE', sequelize_1.Sequelize.col('hire_date')), '=', formatedSearchText));
            }
        }
        if (companyId) {
            whereOptions.company_id = companyId;
        }
        if (year) {
            whereOptions.created_at = {
                [sequelize_1.Op.and]: [
                    sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('YEAR', sequelize_1.Sequelize.col('employee.created_at')), year)
                ]
            };
        }
        try {
            const queryOptions = {
                where: whereOptions,
                include: [
                    // เพิ่ม include สำหรับ company ถ้าต้องการ
                    {
                        model: init_models_1.db.company,
                        as: 'company',
                        attributes: ['company_id', 'company_name'],
                        required: false
                    }
                ],
                order: [['created_at', 'DESC']]
            };
            if (!getAllData) {
                queryOptions.limit = parsedLimit;
                queryOptions.offset = offset;
            }
            const employee = await init_models_1.db.employee.findAndCountAll(queryOptions);
            return {
                data: employee.rows,
                total: employee.count,
                currentPage: getAllData ? null : parsedPage,
                totalPages: getAllData ? null : Math.ceil(employee.count / parsedLimit),
                hasNextPage: getAllData ? false : parsedPage * parsedLimit < employee.count,
                hasPreviousPage: getAllData ? false : parsedPage > 1
            };
        }
        catch (error) {
            logger_1.logger.error(`Error finding employee: ${error}`);
            throw error;
        }
    }
    async updateEmployee(employeeId, employeeData) {
        const employee = await this.findEmployeeById(employeeId);
        if (!employee) {
            logger_1.logger.error(`Employee with ID ${employeeId} not found`);
        }
        return await init_models_1.db.employee.update(employeeData, {
            where: { employee_id: employeeId }
        });
    }
    async deleteEmployee(employeeId) {
        const employee = await this.findEmployeeById(employeeId);
        if (!employee) {
            logger_1.logger.error(`Employee with ID ${employeeId} not found`);
            return null;
        }
        return await init_models_1.db.employee.update({
            status: 'Terminated'
        }, {
            where: { employee_id: employeeId },
        });
    }
}
exports.EmployeeRepository = EmployeeRepository;
exports.employeeRepo = new EmployeeRepository();
//# sourceMappingURL=employee.repo.js.map