"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.positionRepo = exports.PositionRepository = void 0;
const init_models_1 = require("../models/init-models");
const logger_1 = require("../utils/logger");
const sequelize_1 = require("sequelize");
class PositionRepository {
    async createPosition(positionData) {
        try {
            console.log('Creating position with data:', positionData);
            if (positionData.department_id) {
                const department = await init_models_1.db.department.findByPk(positionData.department_id);
                if (!department) {
                    throw new Error(`Department ID ${positionData.department_id} does not exist`);
                }
            }
            const newPosition = await init_models_1.db.position.create({
                position_title: positionData.position_title,
                department_id: positionData.department_id,
                job_description: positionData.job_description,
                minimum_salary: positionData.min_salary,
                maximum_salary: positionData.max_salary,
                is_management: positionData.is_management ? 1 : 0
            });
            logger_1.logger.info(`Position created: ${JSON.stringify(newPosition)}`);
            return newPosition;
        }
        catch (error) {
            logger_1.logger.error(`Error creating position: `, error);
            throw error;
        }
    }
    async findPositionById(positionId) {
        return await init_models_1.db.position.findOne({
            where: { position_id: positionId, is_active: 1 }
        });
    }
    async findAllPositions(searchText, limit, page, year, companyId, departmentId, getAllData) {
        const parsedLimit = getAllData ? undefined : parseInt(String(limit), 10) || 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit;
        const whereOptions = {
            is_active: 1
        };
        let formatedSearchText = null;
        if (searchText) {
            whereOptions[sequelize_1.Op.or] = [
                { position_title: { [sequelize_1.Op.like]: `%${searchText}` } },
                { job_description: { [sequelize_1.Op.like]: `%${searchText}` } },
                { '$department.department_name$': { [sequelize_1.Op.like]: `%${searchText}` } },
            ];
            if (/\d{2}\/\d{2}\/\d{4}/.test(searchText)) {
                const [day, month, year] = searchText.split('/');
                formatedSearchText = `${year}-${month}-${day}`;
                whereOptions[sequelize_1.Op.or].push(sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('DATE', sequelize_1.Sequelize.col('position.created_at')), '=', formatedSearchText));
            }
        }
        // เพิ่มเงื่อนไขสำหรับ company_id
        if (companyId) {
            whereOptions.company_id = companyId;
        }
        // เพิ่มเงื่อนไขสำหรับ department_id
        if (departmentId) {
            whereOptions.department_id = departmentId;
        }
        // เพิ่มเงื่อนไขสำหรับปี (แก้ไข typo ด้วย)
        if (year) {
            whereOptions.created_at = {
                [sequelize_1.Op.and]: [
                    sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('YEAR', sequelize_1.Sequelize.col('position.created_at')), year)
                ]
            };
        }
        try {
            const queryOptions = {
                where: whereOptions,
                include: [
                    {
                        model: init_models_1.db.department,
                        as: 'department',
                        attributes: ['department_id', 'department_name'],
                        required: false
                    },
                    // เพิ่ม include สำหรับ company ถ้าต้องการ
                    // {
                    //     model: db.company,
                    //     as: 'company',
                    //     attributes: ['company_id', 'company_name'],
                    //     required: false
                    // }
                ],
                order: [['created_at', 'DESC']]
            };
            if (!getAllData) {
                queryOptions.limit = parsedLimit;
                queryOptions.offset = offset;
            }
            const positions = await init_models_1.db.position.findAndCountAll(queryOptions);
            return {
                data: positions.rows,
                total: positions.count,
                currentPage: getAllData ? null : parsedPage,
                totalPages: getAllData ? null : Math.ceil(positions.count / parsedLimit),
                hasNextPage: getAllData ? false : parsedPage * parsedLimit < positions.count,
                hasPreviousPage: getAllData ? false : parsedPage > 1
            };
        }
        catch (error) {
            logger_1.logger.error(`Error finding positions:  ${error}`);
            throw error;
        }
    }
    async updatePosition(positionId, positionData) {
        console.log('Updating position with data:', positionData);
        console.log('Position ID:', positionId);
        const position = await this.findPositionById(positionId);
        if (!position) {
            logger_1.logger.error(`Position with ID ${positionId} not found`);
        }
        const newPosition = await init_models_1.db.position.update({
            position_title: positionData.position_title,
            department_id: positionData.department_id,
            job_description: positionData.job_description,
            minimum_salary: positionData.min_salary,
            maximum_salary: positionData.max_salary,
            is_management: positionData.is_management ? 1 : 0
        }, {
            where: {
                position_id: positionId
            }
        });
        logger_1.logger.info(`Position updated: ${JSON.stringify(newPosition)}`);
        return newPosition;
    }
    async deletePosition(positionId) {
        const position = await this.findPositionById(positionId);
        if (!position) {
            logger_1.logger.error(`Position with ID ${positionId} not found`);
        }
        return await init_models_1.db.position.update({
            is_active: 0
        }, {
            where: { position_id: positionId }
        });
    }
}
exports.PositionRepository = PositionRepository;
exports.positionRepo = new PositionRepository();
//# sourceMappingURL=position.repo.js.map