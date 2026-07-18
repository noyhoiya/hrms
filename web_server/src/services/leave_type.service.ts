import { leaveTypeRepo } from "../repositories/leave_type.repo";
import { leave_typeCreationAttributes } from "../models/leave_type";
import { PaginationQuery } from "../interfaces/pagination";
import { redisService } from "./redis.service";
import { logger } from "../utils/logger";

const LEAVE_TYPE_CACHE_PREFIX = 'leave_type:';
const LEAVE_TYPES_CACHE_PREFIX = 'leave_types:';

class LeaveTypeService {
    async create(data: leave_typeCreationAttributes) {
        const newLeave_type = await leaveTypeRepo.create(data);
        await redisService.del(LEAVE_TYPE_CACHE_PREFIX);
        logger.info(`Cache invalidated for prefix: ${LEAVE_TYPES_CACHE_PREFIX}`);
        return newLeave_type;
    }

    async findAll(Options?: PaginationQuery) {
        const page = Options?.page || 1;
        const limit = Options?.limit || 10;
        const searchText = Options?.search || '';
        const year = Options?.year || 0;
        const companyId = Options?.companyId;
        const getAllData = Options?.getAllData;

        const cacheKey = `${LEAVE_TYPES_CACHE_PREFIX}page:${page}:limit:${limit}:search:${searchText}:year:${year}:companyId:${companyId}:getAllData:${getAllData}`;

        try {
            const cachedLeaveTypes = await redisService.get(cacheKey);
            if (cachedLeaveTypes) {
                logger.info('Leave_Types found in cache');
                return JSON.parse(cachedLeaveTypes);
            }
        } catch (error) {
            logger.error('Redis error:', error);
        }

        logger.info('Leave_Types not found in cache, fetching from database');
        const leave_Types = await leaveTypeRepo.findAll(searchText, limit, page, year, companyId, getAllData);

        try {
            await redisService.set(cacheKey, JSON.stringify(leave_Types), 3600); // Cache for 1 hour
        } catch (error) {
            logger.error('Redis error:', error);
        }

        return leave_Types;
    }

    async findById(id: number) {
        const cacheKey = `${LEAVE_TYPE_CACHE_PREFIX}${id}`;

        try {
            const cachedLeaveType = await redisService.get(cacheKey);
            if (cachedLeaveType) {
                logger.info(`Leave Type ${id} dound in cache`);
                return JSON.parse(cachedLeaveType);
            }
        } catch (error) {
            logger.error('Redis error:', error);
        }
        logger.info(`Leave Type ${id} not found in cache, fetching from database`);
        const leave_type = await leaveTypeRepo.findById(id);

        if (leave_type) {
            try {
                await redisService.set(cacheKey, JSON.stringify(leave_type), 3600) // Cache for 1 hour
            } catch (error) {
                logger.error('Redis error:', error);
            }
        }
        return leave_type;
    }

    async update(id: number, data: Partial<leave_typeCreationAttributes>) {
        const updated = await leaveTypeRepo.update(id, data);
        const cacheKey = `${LEAVE_TYPE_CACHE_PREFIX}${id}`;
        await redisService.del(cacheKey);
        await redisService.del(LEAVE_TYPES_CACHE_PREFIX);
        logger.info(`Cache invalidated for key: ${cacheKey}`);
        logger.info(`Cache invalidated for prefix: ${LEAVE_TYPES_CACHE_PREFIX}`);
        return updated;
    }
}

export default new LeaveTypeService();