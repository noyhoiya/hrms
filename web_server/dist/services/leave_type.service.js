"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const leave_type_repo_1 = require("../repositories/leave_type.repo");
const redis_service_1 = require("./redis.service");
const logger_1 = require("../utils/logger");
const LEAVE_TYPE_CACHE_PREFIX = 'leave_type:';
const LEAVE_TYPES_CACHE_PREFIX = 'leave_types:';
class LeaveTypeService {
    async create(data) {
        const newLeave_type = await leave_type_repo_1.leaveTypeRepo.create(data);
        await redis_service_1.redisService.del(LEAVE_TYPE_CACHE_PREFIX);
        logger_1.logger.info(`Cache invalidated for prefix: ${LEAVE_TYPES_CACHE_PREFIX}`);
        return newLeave_type;
    }
    async findAll(Options) {
        const page = Options?.page || 1;
        const limit = Options?.limit || 10;
        const searchText = Options?.search || '';
        const year = Options?.year || 0;
        const companyId = Options?.companyId;
        const getAllData = Options?.getAllData;
        const cacheKey = `${LEAVE_TYPES_CACHE_PREFIX}page:${page}:limit:${limit}:search:${searchText}:year:${year}:companyId:${companyId}:getAllData:${getAllData}`;
        try {
            const cachedLeaveTypes = await redis_service_1.redisService.get(cacheKey);
            if (cachedLeaveTypes) {
                logger_1.logger.info('Leave_Types found in cache');
                return JSON.parse(cachedLeaveTypes);
            }
        }
        catch (error) {
            logger_1.logger.error('Redis error:', error);
        }
        logger_1.logger.info('Leave_Types not found in cache, fetching from database');
        const leave_Types = await leave_type_repo_1.leaveTypeRepo.findAll(searchText, limit, page, year, companyId, getAllData);
        try {
            await redis_service_1.redisService.set(cacheKey, JSON.stringify(leave_Types), 3600); // Cache for 1 hour
        }
        catch (error) {
            logger_1.logger.error('Redis error:', error);
        }
        return leave_Types;
    }
    async findById(id) {
        const cacheKey = `${LEAVE_TYPE_CACHE_PREFIX}${id}`;
        try {
            const cachedLeaveType = await redis_service_1.redisService.get(cacheKey);
            if (cachedLeaveType) {
                logger_1.logger.info(`Leave Type ${id} dound in cache`);
                return JSON.parse(cachedLeaveType);
            }
        }
        catch (error) {
            logger_1.logger.error('Redis error:', error);
        }
        logger_1.logger.info(`Leave Type ${id} not found in cache, fetching from database`);
        const leave_type = await leave_type_repo_1.leaveTypeRepo.findById(id);
        if (leave_type) {
            try {
                await redis_service_1.redisService.set(cacheKey, JSON.stringify(leave_type), 3600); // Cache for 1 hour
            }
            catch (error) {
                logger_1.logger.error('Redis error:', error);
            }
        }
        return leave_type;
    }
    async update(id, data) {
        const updated = await leave_type_repo_1.leaveTypeRepo.update(id, data);
        const cacheKey = `${LEAVE_TYPE_CACHE_PREFIX}${id}`;
        await redis_service_1.redisService.del(cacheKey);
        await redis_service_1.redisService.del(LEAVE_TYPES_CACHE_PREFIX);
        logger_1.logger.info(`Cache invalidated for key: ${cacheKey}`);
        logger_1.logger.info(`Cache invalidated for prefix: ${LEAVE_TYPES_CACHE_PREFIX}`);
        return updated;
    }
}
exports.default = new LeaveTypeService();
//# sourceMappingURL=leave_type.service.js.map