"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.departmentRepo = exports.departmentRepository = void 0;
const logger_1 = require("./../utils/logger");
const init_models_1 = require("../models/init-models");
const sequelize_1 = require("sequelize");
class departmentRepository {
    async createDepartment(departmentData) {
        try {
            if (!departmentData.department_name || departmentData.department_name.trim() === "") {
                throw new Error('Department name is required');
            }
            const formattedData = {
                department_name: departmentData.department_name?.trim(),
                manager_id: departmentData.manager_id ?? null,
                location: departmentData.location ?? null,
                description: departmentData.description ?? null
            };
            // const formattedData: Omit<IDepartment, 'department_id' | 'created_at' | 'updated_at'> = {
            //     department_name: departmentData.department_name.trim(),
            //     manager_id: departmentData.manager_id ?? null,
            //     location: departmentData.location ?? null,
            //     description: departmentData.description ?? null
            // };
            const newDepartment = await init_models_1.db.department.create(formattedData);
            logger_1.logger.info(`Department created: ${JSON.stringify(newDepartment)}`);
            return newDepartment;
        }
        catch (error) {
            logger_1.logger.error(`Error creating department: `, error);
            throw error;
        }
    }
    async findDepartmentById(departmentId) {
        return await init_models_1.db.department.findByPk(departmentId);
    }
    async findAllDepartments(searchText, limit, page, year, companyId, getAllData) {
        const parsedLimit = getAllData ? undefined : parseInt(String(limit), 10) || 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit;
        const whereOptions = {};
        let formatedSearchText = null;
        if (searchText) {
            whereOptions[sequelize_1.Op.or] = [
                { department_name: { [sequelize_1.Op.like]: `%${searchText}%` } },
                { location: { [sequelize_1.Op.like]: `%${searchText}%` } },
                { description: { [sequelize_1.Op.like]: `%${searchText}%` } },
            ];
            if (/\d{2}\/\d{2}\/\d{4}/.test(searchText)) {
                const [day, month, year] = searchText.split('/');
                formatedSearchText = `${year}-${month}-${day}`;
                whereOptions[sequelize_1.Op.or].push(sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('DATE', sequelize_1.Sequelize.col('department.created_at')), '=', formatedSearchText));
            }
        }
        if (companyId) {
            whereOptions.company_id = companyId;
        }
        // เพิ่มเงื่อนไขสำหรับปี (แก้ไข typo ด้วย)
        if (year) {
            whereOptions.created_at = {
                [sequelize_1.Op.and]: [
                    sequelize_1.Sequelize.where(sequelize_1.Sequelize.fn('YEAR', sequelize_1.Sequelize.col('department.created_at')), year)
                ]
            };
        }
        try {
            const queryOptions = {
                where: whereOptions,
                attributes: ['department_id', 'department_name', 'manager_id', 'location', 'description', 'is_active', 'created_at', 'updated_at'],
                include: [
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
            const departments = await init_models_1.db.department.findAndCountAll(queryOptions);
            return {
                data: departments.rows,
                total: departments.count,
                currentPage: getAllData ? null : parsedPage,
                totalPages: getAllData ? null : Math.ceil(departments.count / parsedLimit),
                hasNextPage: getAllData ? false : parsedPage * parsedLimit < departments.count,
                hasPreviousPage: getAllData ? false : parsedPage > 1
            };
        }
        catch (error) {
            logger_1.logger.error(`Error finding departments: ${error}`);
            throw error;
        }
    }
    async updateDepartment(departmentId, departmentData) {
        const response = await this.findDepartmentById(departmentId);
        if (!response) {
            logger_1.logger.error(`Department With ID ${departmentId} not found`);
        }
        const formattedData = {
            department_name: departmentData.department_name?.trim(),
            manager_id: departmentData.manager_id ?? null,
            location: departmentData.location ?? null,
            description: departmentData.description ?? null,
            updated_at: new Date()
        };
        return await init_models_1.db.department.update(formattedData, {
            where: {
                department_id: departmentId
            }
        });
    }
    async deleteDepartment(departmentId) {
        const response = await this.findDepartmentById(departmentId);
        if (!response) {
            logger_1.logger.error(`Department With ID ${departmentId} not found`);
        }
        const deleted = await response?.update({ is_active: 0 }, { where: { department_id: departmentId } });
        return deleted;
    }
}
exports.departmentRepository = departmentRepository;
exports.departmentRepo = new departmentRepository();
//# sourceMappingURL=department.repo.js.map