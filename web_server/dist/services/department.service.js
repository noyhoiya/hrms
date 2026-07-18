"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const department_repo_1 = require("./../repositories/department.repo");
const redis_service_1 = require("./redis.service");
const logger_1 = require("../utils/logger");
const DEPARTMENT_CACHE_PREFIX = 'department:';
const DEPARTMENTS_CACHE_PREFIX = 'departments:';
class DepartmentService {
    async create(data) {
        const newDepartment = await department_repo_1.departmentRepo.createDepartment(data);
        // Invalidate cache for findAll
        await redis_service_1.redisService.delByPattern(`${DEPARTMENTS_CACHE_PREFIX}*`);
        logger_1.logger.info(`Cache invalidated for all keys starting with: ${DEPARTMENTS_CACHE_PREFIX}*`);
        return newDepartment;
    }
    async findAll(options) {
        const page = options?.page || 1;
        const limit = options?.limit || 10;
        const searchText = options?.search || '';
        const year = options?.year || 0;
        const companyId = options?.companyId;
        const getAllData = options?.getAllData;
        // ✅ ตรวจสอบและ sanitize input ก่อนใช้
        const safeCompanyId = companyId && !isNaN(Number(companyId)) ? Number(companyId) : undefined;
        const safeYear = year && !isNaN(Number(year)) ? Number(year) : 0;
        const cacheKey = `${DEPARTMENTS_CACHE_PREFIX}page:${page}:limit:${limit}:search:${searchText}:year:${safeYear}:companyId:${safeCompanyId}:getAllData:${getAllData}`;
        console.log('Cache Key:', cacheKey);
        try {
            const cachedDepartments = await redis_service_1.redisService.get(cacheKey);
            if (cachedDepartments) {
                logger_1.logger.info('Departments found in cache');
                return JSON.parse(cachedDepartments);
            }
        }
        catch (error) {
            logger_1.logger.error('Redis error:', error);
        }
        logger_1.logger.info('Departments not found in cache, fetching from database');
        let departments;
        try {
            departments = await department_repo_1.departmentRepo.findAllDepartments(searchText, limit, page, year, companyId, getAllData);
        }
        catch (error) {
            logger_1.logger.error('Database error:', error);
        }
        try {
            await redis_service_1.redisService.set(cacheKey, JSON.stringify(departments), 3600); // Cache for 1 hour
        }
        catch (error) {
            logger_1.logger.error('Database error in findAllDepartments:', error);
            console.error('Error details:', error);
            throw error;
        }
        return departments;
    }
    async findById(id) {
        const cacheKey = `${DEPARTMENT_CACHE_PREFIX}${id}`;
        try {
            const cachedDepartment = await redis_service_1.redisService.get(cacheKey);
            if (cachedDepartment) {
                logger_1.logger.info(`Department ${id} found in cache`);
                return JSON.parse(cachedDepartment);
            }
        }
        catch (error) {
            logger_1.logger.error('Redis error:', error);
        }
        logger_1.logger.info(`Department ${id} not found in cache, fetching from database`);
        const department = await department_repo_1.departmentRepo.findDepartmentById(id);
        if (department) {
            try {
                await redis_service_1.redisService.set(cacheKey, JSON.stringify(department), 3600); // Cache for 1 hour
            }
            catch (error) {
                logger_1.logger.error('Redis error:', error);
            }
        }
        return department;
    }
    async update(id, data) {
        const updated = await department_repo_1.departmentRepo.updateDepartment(id, data);
        const cacheKey = `${DEPARTMENT_CACHE_PREFIX}${id}`;
        await redis_service_1.redisService.del(cacheKey);
        // ลบแคชรายการทั้งหมด (findAll)
        await redis_service_1.redisService.delByPattern(`${DEPARTMENTS_CACHE_PREFIX}*`);
        logger_1.logger.info(`Cache invalidated for key: ${cacheKey}`);
        logger_1.logger.info(`Cache invalidated for all: ${DEPARTMENTS_CACHE_PREFIX}*`);
        return updated;
    }
    async delete(id) {
        const deleted = await department_repo_1.departmentRepo.deleteDepartment(id);
        const cacheKey = `${DEPARTMENT_CACHE_PREFIX}${id}`;
        await redis_service_1.redisService.del(cacheKey);
        await redis_service_1.redisService.delByPattern(`${DEPARTMENTS_CACHE_PREFIX}*`);
        logger_1.logger.info(`Cache invalidated for key: ${cacheKey}`);
        logger_1.logger.info(`Cache invalidated for all: ${DEPARTMENTS_CACHE_PREFIX}*`);
        return deleted;
    }
}
exports.default = new DepartmentService();
//# sourceMappingURL=department.service.js.map