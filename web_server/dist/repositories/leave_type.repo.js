"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leaveTypeRepo = exports.LeaveTypeRepository = void 0;
const init_models_1 = require("../models/init-models");
const logger_1 = require("../utils/logger");
const sequelize_1 = require("sequelize");
class LeaveTypeRepository {
    async create(data) {
        try {
            const newLeave_type = await init_models_1.db.leave_type.create(data);
            logger_1.logger.info(`Leave_type created: ${JSON.stringify(newLeave_type)}`);
            return newLeave_type;
        }
        catch (error) {
            logger_1.logger.error(`Error creating leave_type: `, error);
            throw error;
        }
    }
    async findById(id) {
        return await init_models_1.db.leave_type.findByPk(id);
    }
    async findAll(searchText, limit, page, year, companyId, getAllData) {
        const parsedLimit = getAllData ? undefined : parseInt(String(limit), 10) || 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit;
        const whereOptions = {};
        let formatedSearchText = null;
        if (searchText) {
            whereOptions[sequelize_1.Op.or] = [
                { leave_type_name: { [sequelize_1.Op.like]: `%${searchText}%` } },
                { description: { [sequelize_1.Op.like]: `%${searchText}%` } },
            ];
            if (/\d{2}\/\d{2}\/\d{4}/.test(searchText)) {
                const [day, month, year] = searchText.split('/');
                formatedSearchText = `${year}-${month}-${day}`;
                whereOptions[sequelize_1.Op.or].push(sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('DATE', sequelize_1.Sequelize.col('leave_type.created_at')), '=', formatedSearchText));
            }
        }
        if (companyId) {
            whereOptions.company_id = companyId;
        }
        if (year) {
            whereOptions.created_at = {
                [sequelize_1.Op.and]: [
                    sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('YEAR', sequelize_1.Sequelize.col('leave_type.created_at')), year)
                ]
            };
        }
        try {
            const queryOptions = {
                where: whereOptions,
                // include: [
                //     {
                //         model: db.company,
                //         as: 'company',
                //         attributes: ['company_id', 'company_name'],
                //         required: false
                //     }
                // ]
                order: [['created_at', 'DESC']]
            };
            if (!getAllData) {
                queryOptions.limit = parsedLimit;
                queryOptions.offset = offset;
            }
            const leave_types = await init_models_1.db.leave_type.findAndCountAll(queryOptions);
            return {
                data: leave_types.rows,
                total: leave_types.count,
                currentPage: getAllData ? null : parsedPage,
                totalPages: getAllData ? null : Math.ceil(leave_types.count / parsedLimit),
                hasNextPage: getAllData ? false : parsedPage * parsedLimit < leave_types.count,
                hasPreviousPage: getAllData ? false : parsedPage > 1
            };
        }
        catch (error) {
            logger_1.logger.error(`Error finding leave_type: ${error}`);
            throw error;
        }
    }
    async update(id, data) {
        const leave_types = await this.findById(id);
        if (!leave_types) {
            logger_1.logger.error(`Leave Type with ID ${id} not found`);
            return null;
        }
        const updateLeaveType = await leave_types.update(data, {
            where: { leave_type_id: id }
        });
        logger_1.logger.info(`Leave Type updated: ${JSON.stringify(updateLeaveType)}`);
        return updateLeaveType;
    }
    async delete(id) {
        const leave_types = await this.findById(id);
        if (!leave_types) {
            logger_1.logger.error(`Leave Type with ID ${id} not found`);
            return false;
        }
        await leave_types.destroy();
        logger_1.logger.info(`Leave type with ID ${id} deleted`);
        return true;
    }
}
exports.LeaveTypeRepository = LeaveTypeRepository;
exports.leaveTypeRepo = new LeaveTypeRepository();
//# sourceMappingURL=leave_type.repo.js.map