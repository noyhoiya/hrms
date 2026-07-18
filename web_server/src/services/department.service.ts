import { departmentRepo } from './../repositories/department.repo';
import { departmentCreationAttributes } from '../models/department';
import {PaginationQuery} from '../interfaces/pagination';
import { redisService } from './redis.service';
import { logger } from '../utils/logger';

const DEPARTMENT_CACHE_PREFIX = 'department:';
const DEPARTMENTS_CACHE_PREFIX = 'departments:';

class DepartmentService {
    async create(data: departmentCreationAttributes) {
        const newDepartment = await departmentRepo.createDepartment(data);
        // Invalidate cache for findAll
        await redisService.delByPattern(`${DEPARTMENTS_CACHE_PREFIX}*`);
        logger.info(`Cache invalidated for all keys starting with: ${DEPARTMENTS_CACHE_PREFIX}*`);
        return newDepartment;
    }

    async findAll(options?: PaginationQuery) {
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
            const cachedDepartments = await redisService.get(cacheKey);
            if (cachedDepartments) {
                logger.info('Departments found in cache');
                return JSON.parse(cachedDepartments);
            }
        } catch (error) {
            logger.error('Redis error:', error);
        }

        logger.info('Departments not found in cache, fetching from database');
        let departments;
        try {
            departments = await departmentRepo.findAllDepartments(searchText, limit, page, year, companyId, getAllData);
        } catch (error) {
            logger.error('Database error:', error);
        }
        

        try {
            await redisService.set(cacheKey, JSON.stringify(departments), 3600); // Cache for 1 hour
        } catch (error) {
            logger.error('Database error in findAllDepartments:', error);
            console.error('Error details:', error);
            throw error;
        }

        return departments;
    }

    async findById(id: number) {
        const cacheKey = `${DEPARTMENT_CACHE_PREFIX}${id}`;

        try {
            const cachedDepartment = await redisService.get(cacheKey);
            if (cachedDepartment) {
                logger.info(`Department ${id} found in cache`);
                return JSON.parse(cachedDepartment);
            }
        } catch (error) {
            logger.error('Redis error:', error);
        }

        logger.info(`Department ${id} not found in cache, fetching from database`);
        const department = await departmentRepo.findDepartmentById(id);

        if (department) {
            try {
                await redisService.set(cacheKey, JSON.stringify(department), 3600); // Cache for 1 hour
            } catch (error) {
                logger.error('Redis error:', error);
            }
        }

        return department;
    }

    async update(id: number, data: Partial<departmentCreationAttributes>) {
        const updated = await departmentRepo.updateDepartment(id, data);
        const cacheKey = `${DEPARTMENT_CACHE_PREFIX}${id}`;
        await redisService.del(cacheKey);
        // ลบแคชรายการทั้งหมด (findAll)
    await redisService.delByPattern(`${DEPARTMENTS_CACHE_PREFIX}*`);
    
        logger.info(`Cache invalidated for key: ${cacheKey}`);
        logger.info(`Cache invalidated for all: ${DEPARTMENTS_CACHE_PREFIX}*`);
        return updated;
    }

    async delete(id: number) {
        const deleted = await departmentRepo.deleteDepartment(id);
        const cacheKey = `${DEPARTMENT_CACHE_PREFIX}${id}`;
        await redisService.del(cacheKey);
        await redisService.delByPattern(`${DEPARTMENTS_CACHE_PREFIX}*`);
        logger.info(`Cache invalidated for key: ${cacheKey}`);
        logger.info(`Cache invalidated for all: ${DEPARTMENTS_CACHE_PREFIX}*`);
        return deleted;
    }
    
}

export default new DepartmentService();