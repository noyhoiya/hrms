"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// import { IFindOptions } from '../interfaces/pagination';
const init_models_1 = require("../models/init-models");
const logger_1 = require("../utils/logger");
const sequelize_1 = require("sequelize");
class LeaveApplicationRepository {
    async create(data) {
        try {
            // Clean the data before creating
            const cleanData = { ...data };
            // Ensure employee_id is a number
            if (cleanData.employee_id && typeof cleanData.employee_id === 'object') {
                cleanData.employee_id = cleanData.employee_id.id || cleanData.employee_id.employee_id;
            }
            // Convert to number if it's a string
            if (typeof cleanData.employee_id === 'string') {
                cleanData.employee_id = parseInt(cleanData.employee_id, 10);
            }
            const newLeave_app = await init_models_1.db.leave_application.create(cleanData);
            logger_1.logger.info(`Leave Application created: ${JSON.stringify(newLeave_app)}`);
            return newLeave_app;
        }
        catch (error) {
            logger_1.logger.error(`Error creating leave application`, error);
            throw error;
        }
        // try {
        //   const newLeave_app = await db.leave_application.create(data);
        //   logger.info(`Leave Application created: ${JSON.stringify(newLeave_app)}`);
        //   return newLeave_app;
        // } catch (error) {
        //   logger.error(`Error creating leave application`, error);
        //   throw error;
        // }
    }
    async findAll(searchText, limit, page, year, employeeId, companyId, getAllData) {
        //  const parsedLimit = getAllData ? undefined : parseInt(String(limit), 10) || 10;
        const parsedLimit = limit && limit > 0 ? Math.min(limit, 100) : 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit;
        const whereOptions = {};
        let formattedSearchText = null;
        if (searchText && searchText.trim()) {
            const trimmedSearchText = searchText.trim();
            whereOptions[sequelize_1.Op.or] = [
                { reason: { [sequelize_1.Op.like]: `%${trimmedSearchText}%` } },
                { status: { [sequelize_1.Op.like]: `%${trimmedSearchText}%` } },
                { rejection_reason: { [sequelize_1.Op.like]: `%${trimmedSearchText}%` } },
                { emergency_contact: { [sequelize_1.Op.like]: `%${trimmedSearchText}%` } },
                { first_day_period: { [sequelize_1.Op.like]: `%${trimmedSearchText}%` } },
                { last_day_period: { [sequelize_1.Op.like]: `%${trimmedSearchText}%` } },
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
                    whereOptions[sequelize_1.Op.or].push(sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('DATE', sequelize_1.Sequelize.col('leave_application.created_at')), '=', formattedSearchText));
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
            whereOptions.created_at = {
                [sequelize_1.Op.and]: [
                    sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('YEAR', sequelize_1.Sequelize.col('leave_application.created_at')), year)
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
                    // {
                    //     model: db.company,
                    //     as: 'company',
                    //     attributes: ['company_id', 'company_name'],
                    //     required: false
                    // }
                ],
                order: [['created_at', 'DESC']],
                distinct: true
            };
            if (!getAllData) {
                queryOptions.limit = parsedLimit;
                queryOptions.offset = offset;
            }
            // Log query for debugging (remove in production)
            console.log('Query options:', JSON.stringify(queryOptions, null, 2));
            const leave_applications = await init_models_1.db.leave_application.findAndCountAll(queryOptions);
            return {
                data: leave_applications.rows,
                total: leave_applications.count,
                currentPage: getAllData ? null : parsedPage,
                totalPages: getAllData ? null : Math.ceil(leave_applications.count / parsedLimit),
                hasNextPage: getAllData ? false : parsedPage * parsedLimit < leave_applications.count,
                hasPreviousPage: getAllData ? false : parsedPage > 1
            };
        }
        catch (error) {
            logger_1.logger.error(`Error finding leave_application: ${error}`);
            throw error;
        }
    }
    async findById(id) {
        return await init_models_1.db.leave_application.findByPk(id);
    }
    async update(id, data) {
        const leave_application = await this.findById(id);
        if (!leave_application) {
            logger_1.logger.error(`Leave Application with ID ${id} not found`);
            return null;
        }
        // Transform employee_id if it's an object
        const cleanData = { ...data };
        if (cleanData.employee_id && typeof cleanData.employee_id === 'object') {
            cleanData.employee_id = cleanData.employee_id.id || cleanData.employee_id.employee_id;
        }
        const update_Leave_Application = await leave_application.update(cleanData, {
            where: { application_id: id },
            returning: true
        });
        logger_1.logger.info(`Leave Application updated: ${JSON.stringify(update_Leave_Application)}`);
        return update_Leave_Application;
    }
    async delete(id) {
        const leave_application = await this.findById(id);
        if (!leave_application) {
            logger_1.logger.error(`Leave Application with ID ${id} not found`);
            return false;
        }
        await init_models_1.db.leave_application.destroy({ where: { application_id: id } });
        logger_1.logger.info(`Leave Application with ID ${id} deleted`);
        return true;
    }
    async statusApplication(employee_Id, application_Id, company_Id, getAllData) {
        try {
            let whereConditions = [];
            let queryParams = [];
            // let paramIndex = 1;
            console.log('getAllData value: ', getAllData);
            const hasSpecificFilter = (employee_Id !== undefined && employee_Id !== null && employee_Id > 0) ||
                (application_Id !== undefined && application_Id !== null && application_Id > 0);
            let selectQuery = `
        SELECT 
        la.employee_id,
         la.application_id,
         la.status AS leave_status,
          laa.approver_id,
           e.first_name, 
           laa.status AS approval_status  
         FROM ssb.leave_application la 
          LEFT JOIN leave_application_approver laa on la.application_id = laa.application_id 
          LEFT JOIN leave_approver lap on laa.approver_id = lap.approver_id
          LEFT JOIN employee e on lap.employee_id = e.employee_id
          LEFT JOIN employee e_app on e_app.employee_id = la.employee_id
          `;
            if (company_Id !== undefined && company_Id !== null && company_Id > 0) {
                selectQuery += ` LEFT JOIN company c on c.company_id = e.company_id`;
                whereConditions.push(`c.company_id = ?`);
                queryParams.push(company_Id);
            }
            if (employee_Id !== undefined && employee_Id !== null && employee_Id > 0) {
                whereConditions.push(`la.employee_id = ?`);
                queryParams.push(employee_Id);
            }
            if (application_Id !== undefined && application_Id !== null && application_Id > 0) {
                whereConditions.push(`la.application_id = ?`);
                queryParams.push(application_Id);
            }
            if (hasSpecificFilter) {
                // มี filter เจาะจง → ใช้ WHERE ตามปกติ
            }
            else {
                // ไม่มี filter เจาะจง → ดึงทั้งหมด (ไม่ต้องเช็ค getAllData)
                // หมายเหตุ: getAllData ถูกละเลยโดยเจตนา
            }
            // Add WHERE clause if conditions exist 
            if (whereConditions.length > 0) {
                selectQuery += ` WHERE ${whereConditions.join(' AND ')}`;
            }
            // Add ORDER BY
            selectQuery += ` ORDER BY lap.approver_order ASC`;
            console.log('SQL Query:', selectQuery);
            console.log('Query Params:', queryParams);
            // Execute main Query
            const results = await init_models_1.db.sequelize.query(selectQuery, {
                replacements: queryParams,
                type: sequelize_1.QueryTypes.SELECT
            });
            return results;
        }
        catch (error) {
            logger_1.logger.error(`Error finding statusApplication: ${error}`);
            throw error;
        }
    }
}
exports.default = new LeaveApplicationRepository();
//# sourceMappingURL=leave_application.repo.js.map