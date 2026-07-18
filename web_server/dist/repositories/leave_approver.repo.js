"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leaveApproverRepo = void 0;
const init_models_1 = require("../models/init-models");
const logger_1 = require("../utils/logger");
const sequelize_1 = require("sequelize");
class LeaveApproverRepository {
    async create(data) {
        try {
            const newApprover = await init_models_1.db.leave_approver.create(data);
            logger_1.logger.info(`Leave approver created: ${JSON.stringify(newApprover)}`);
            return newApprover;
        }
        catch (error) {
            logger_1.logger.error(`Error creating leave approver: `, error);
            throw error;
        }
    }
    async findById(id) {
        return await init_models_1.db.leave_approver.findOne({
            where: { approver_id: id, is_active: 1 }
        });
    }
    async findByEmpID(employee_id) {
        try {
            let selectQuery = `
                  SELECT a.approver_order AS app_order
                      FROM leave_approver a
                        WHERE a.employee_id = ${employee_id}
                        AND a.is_active = 1`;
            const result = await init_models_1.db.sequelize.query(selectQuery, { type: sequelize_1.QueryTypes.SELECT });
            if (!result) {
                logger_1.logger.error('Error finding leave_approver not found');
                return null;
            }
            logger_1.logger.info(`Leave approver found: ${JSON.stringify(result)}`);
            return result;
        }
        catch (error) {
            logger_1.logger.error(`Error finding leave_approver: ${error}`);
            throw error;
        }
    }
    async findAll(searchText, limit, page, year, employeeId, companyId, getAllData) {
        const parsedLimit = limit && limit > 0 ? Math.min(limit, 100) : 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit;
        const whereOptions = {
            is_active: 1
        };
        let formattedSearchText = null;
        if (searchText && searchText.trim()) {
            const trimmedSearchText = searchText.trim();
            whereOptions[sequelize_1.Op.or] = [
                { approver_order: { [sequelize_1.Op.like]: `%${trimmedSearchText}%` } },
                { department_id: { [sequelize_1.Op.like]: `%${trimmedSearchText}%` } },
            ];
            // Date search with better regex and validation
            const dateRegex = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
            const dateMatch = trimmedSearchText.match(dateRegex);
            if (dateMatch) {
                const [, day, month, year] = dateMatch;
                const dayNum = parseInt(day, 10);
                const monthNum = parseInt(month, 10);
                const yearNum = parseInt(year, 10);
                if (dayNum >= 1 && dayNum <= 31 &&
                    monthNum >= 1 && monthNum <= 12 &&
                    yearNum >= 1900 && yearNum <= new Date().getFullYear() + 10) {
                    formattedSearchText = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
                    whereOptions[sequelize_1.Op.or].push(sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('DATE', sequelize_1.Sequelize.col('leave_approver.created_at')), '=', formattedSearchText));
                }
            }
        }
        if (companyId && companyId > 0) {
            whereOptions.company_id = companyId;
        }
        if (employeeId && employeeId > 0) {
            whereOptions.employee_id = employeeId;
        }
        if (year && year >= 1900 && year <= new Date().getFullYear() + 10) {
            whereOptions.create_at = {
                [sequelize_1.Op.and]: [
                    sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('YEAR', sequelize_1.Sequelize.col('leave_approver.created_at')), year)
                ]
            };
        }
        try {
            const queryOptions = {
                where: whereOptions,
                include: [
                    {
                        model: init_models_1.db.employee,
                        as: 'employee',
                        attributes: ['employee_id', 'first_name', 'last_name'],
                        required: false
                    },
                    {
                        model: init_models_1.db.leave_type,
                        as: 'leave_type',
                        attributes: ['leave_type_id', 'leave_type_name'],
                        required: false
                    },
                    {
                        model: init_models_1.db.department,
                        as: 'department',
                        attributes: ['department_id', 'department_name'],
                        required: false
                    },
                    // {
                    //     model: db.company,
                    //     as: 'company',
                    //     attributes: ['company_id', 'company_name'],
                    //     required: false
                    // },
                ],
                order: [['created_at', 'DESC']],
                distinct: true
            };
            if (!getAllData) {
                queryOptions.limit = parsedLimit;
                queryOptions.offset = offset;
            }
            console.log('Query options:', JSON.stringify(queryOptions, null, 2));
            const leave_approvers = await init_models_1.db.leave_approver.findAndCountAll(queryOptions);
            return {
                data: leave_approvers.rows,
                total: leave_approvers.count,
                currentPage: getAllData ? null : parsedPage,
                totalPages: getAllData ? null : Math.ceil(leave_approvers.count / parsedLimit),
                hasNextPage: getAllData ? false : parsedPage * parsedLimit < leave_approvers.count,
                hasPreviousPage: getAllData ? false : parsedPage > 1
            };
        }
        catch (error) {
            logger_1.logger.error(`Error finding leave_approver: ${error}`);
            throw error;
        }
    }
    async findApprover(department, approverOrder) {
        try {
            let selectQuery = `
                  SELECT a.employee_id AS approver_employee_id
                      FROM leave_approver a
                        WHERE (a.department_id = ${department} OR a.department_id IS NULL)
                      AND a.approver_order = ${approverOrder};
                      AND a.is_active = 1`;
            const result = await init_models_1.db.sequelize.query(selectQuery, { type: sequelize_1.QueryTypes.SELECT });
            if (!result) {
                logger_1.logger.error('Error finding leave_approver not found');
                return null;
            }
            logger_1.logger.info(`Leave approver found: ${JSON.stringify(result)}`);
            return result;
        }
        catch (error) {
            logger_1.logger.error(`Error finding leave_approver: ${error}`);
            throw error;
        }
    }
    async update(id, data) {
        console.log('Update data:', data);
        console.log('Update ID:', id);
        const approver = await this.findById(id);
        if (!approver) {
            logger_1.logger.error(`Leave approver with ID ${id} not found`);
            return null;
        }
        const updatedApprover = await approver.update(data, { where: { approver_id: id, is_active: 1 } });
        console.log('Updated approver:', updatedApprover.toJSON());
        logger_1.logger.info(`Leave approver updated: ${JSON.stringify(updatedApprover)}`);
        return updatedApprover;
    }
    async delete(id) {
        const approver = await this.findById(id);
        if (!approver) {
            logger_1.logger.error(`Leave approver with ID ${id} not found`);
            return false;
        }
        await approver.update({ is_active: 0 }, { where: { approver_id: id, is_active: 1 } });
        logger_1.logger.info(`Leave approver with ID ${id} deleted`);
        return true;
    }
}
exports.leaveApproverRepo = new LeaveApproverRepository();
//# sourceMappingURL=leave_approver.repo.js.map