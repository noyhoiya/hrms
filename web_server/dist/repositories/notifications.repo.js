"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationRepo = exports.NotificationsRepository = void 0;
const init_models_1 = require("../models/init-models");
const logger_1 = require("../utils/logger");
const sequelize_1 = require("sequelize");
class NotificationsRepository {
    async create(data) {
        try {
            const New_notification = await init_models_1.db.notifications.create(data);
            logger_1.logger.info(`Notification created: ${JSON.stringify(New_notification)}`);
            return New_notification;
        }
        catch (error) {
            logger_1.logger.error(`Error creating notifications: `, error);
            throw error;
        }
    }
    async findAll(searchText, limit, page, year, recipientId, companyId, getAllData) {
        const parsedLimit = limit && limit > 0 ? Math.min(limit, 100) : 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit;
        let whereConditions = [];
        let queryParams = [];
        let paramIndex = 1;
        // Base Query 
        let selectQuery = `SELECT no.*, e.first_name, e.last_name From notifications no 
                            LEFT JOIN employee e ON no.recipient_id = e.employee_id `;
        // Company Filter
        if (companyId && companyId > 0) {
            selectQuery += ` LEFT JOIN company com ON e.company_id = com.company_id`;
            whereConditions.push(`e.company_id = ?`);
            queryParams.push(companyId);
        }
        // recipient Filter
        if (recipientId && recipientId > 0) {
            whereConditions.push(`no.recipient_Id = ?`);
            queryParams.push(recipientId);
        }
        if (year && year > 1900 && year < 3000) {
            whereConditions.push(`YEAR(no.created_at) = ?`);
            queryParams.push(year);
        }
        // Search Text CommandListOptions
        if (searchText && searchText.trim()) {
            const trimmedSearchText = searchText.trim();
            const searchConditions = [];
            // Text Search in approver_order, status, rejection_reason
            searchConditions.push(`no.type LIKE ?`);
            queryParams.push(`%${trimmedSearchText}%`);
            searchConditions.push(`no.message LIKE ?`);
            queryParams.push(`%${trimmedSearchText}%`);
            searchConditions.push(`no.data LIKE ?`);
            queryParams.push(`%${trimmedSearchText}%`);
            const qLower = trimmedSearchText.toLowerCase();
            const isReadMap = {
                'read': 1, 'true': 1, '1': 1, 'yes': 1,
                'unread': 0, 'false': 0, '0': 0, 'no': 0,
            };
            if (qLower in isReadMap) {
                searchConditions.push(`no.is_read = ?`);
                queryParams.push(isReadMap[qLower]);
            }
            // Date Search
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
                    const formattedDate = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
                    searchConditions.push(`DATE(no.created_at) = ?`);
                    queryParams.push(formattedDate);
                }
            }
            if (searchConditions.length > 0) {
                whereConditions.push(`(${searchConditions.join('  OR ')})`);
            }
        }
        // Add WHERE clause if conditions exist
        if (whereConditions.length > 0) {
            selectQuery += ` WHERE ${whereConditions.join(' AND ')}`;
        }
        //  Add ORDER By
        selectQuery += ` ORDER BY no.created_at DESC`;
        let countQuery = `
                SELECT COUNT(DISTINCT no.notification_id) as total
                FROM notifications no
                LEFT JOIN employee e ON no.recipient_id = e.employee_id
                `;
        if (whereConditions.length > 0) {
            countQuery += ` WHERE ${whereConditions.join(' AND ')}`;
        }
        try {
            const countResult = await init_models_1.db.sequelize.query(countQuery, {
                replacements: queryParams,
                type: sequelize_1.QueryTypes.SELECT
            });
            const totalCount = countResult[0].total;
            // Add pagination to main query
            if (!getAllData) {
                selectQuery += `    LIMIT ? OFFSET ?`;
                queryParams.push(parsedLimit, offset);
            }
            console.log('SQL Query:', selectQuery);
            console.log('Query Params:', queryParams);
            // Execute main Query
            const results = await init_models_1.db.sequelize.query(selectQuery, {
                replacements: queryParams,
                type: sequelize_1.QueryTypes.SELECT
            });
            return {
                data: results,
                total: totalCount,
                currentPage: getAllData ? null : parsedPage,
                totalPages: getAllData ? null : Math.ceil(totalCount / parsedLimit),
                hasNextPage: getAllData ? false : parsedPage * parsedLimit < totalCount,
                hasPreviousPage: getAllData ? false : parsedPage > 1
            };
        }
        catch (error) {
            logger_1.logger.error(`Error finding Notifications: ${error}`);
            throw error;
        }
    }
    async find_New_coming(recipientId, companyId) {
        // ตรวจพารามิเตอร์เบื้องต้น
        if (!recipientId || recipientId <= 0) {
            throw new Error('recipientId is required');
        }
        let whereConditions = [];
        let queryParams = [];
        let selectQuery = `SELECT no.*, e.first_name, e.last_name From notifications no 
                            LEFT JOIN employee e ON no.recipient_id = e.employee_id 
                            `;
        // Company Filter
        if (companyId && companyId > 0) {
            selectQuery += ` LEFT JOIN company com ON e.company_id = com.company_id`;
            whereConditions.push(`e.company_id = ?`);
            queryParams.push(companyId);
        }
        whereConditions.push(`no.recipient_id = ?`);
        queryParams.push(recipientId);
        whereConditions.push(`no.is_read = ?`);
        queryParams.push(0);
        // Add WHERE clause if conditions exist
        if (whereConditions.length > 0) {
            selectQuery += ` WHERE ${whereConditions.join(' AND ')}`;
        }
        //  Add ORDER By
        selectQuery += ` ORDER BY no.created_at DESC`;
        console.log('SQL Query:', selectQuery);
        console.log('Query Params:', queryParams);
        // Execute main Query
        const results = await init_models_1.db.sequelize.query(selectQuery, {
            replacements: queryParams,
            type: sequelize_1.QueryTypes.SELECT
        });
        if (!results) {
            logger_1.logger.error('Error finding notifications not found');
            return null;
        }
        logger_1.logger.info(`Notifications found: ${JSON.stringify(results)}`);
        return results;
    }
    async find_Read(recipientId, companyId) {
        // ตรวจพารามิเตอร์เบื้องต้น
        if (!recipientId || recipientId <= 0) {
            throw new Error('recipientId is required');
        }
        let whereConditions = [];
        let queryParams = [];
        let selectQuery = `SELECT no.*, e.first_name, e.last_name From notifications no 
                            LEFT JOIN employee e ON no.recipient_id = e.employee_id 
                            `;
        // Company Filter
        if (companyId && companyId > 0) {
            selectQuery += ` LEFT JOIN company com ON e.company_id = com.company_id`;
            whereConditions.push(`e.company_id = ?`);
            queryParams.push(companyId);
        }
        // recipient Filter
        whereConditions.push(`no.recipient_id = ?`);
        queryParams.push(recipientId);
        whereConditions.push(`no.is_read = ?`);
        queryParams.push(1);
        // Add WHERE clause if conditions exist
        if (whereConditions.length > 0) {
            selectQuery += ` WHERE ${whereConditions.join(' AND ')}`;
        }
        //  Add ORDER By
        selectQuery += ` ORDER BY no.created_at DESC`;
        console.log('SQL Query:', selectQuery);
        console.log('Query Params:', queryParams);
        // Execute main Query
        const results = await init_models_1.db.sequelize.query(selectQuery, {
            replacements: queryParams,
            type: sequelize_1.QueryTypes.SELECT
        });
        if (!results) {
            logger_1.logger.error('Error finding notifications not found');
            return null;
        }
        logger_1.logger.info(`Notifications found: ${JSON.stringify(results)}`);
        return results;
    }
    async findById(id) {
        const result = await init_models_1.db.notifications.findOne({
            where: { notification_id: id, is_read: 0 }
        });
        if (!result) {
            logger_1.logger.error('Error finding notifications not found');
            return null;
        }
        logger_1.logger.info(`Notifications found: ${JSON.stringify(result)}`);
        return result;
    }
    async update(id, data) {
        const notification = await this.findById(id);
        if (!notification) {
            logger_1.logger.error(`Notifications with ID ${id} not found`);
            return null;
        }
        const result = await notification.update(data, {
            where: { notification_id: id, is_read: 0 },
            // returning: true
        });
        logger_1.logger.info(`Notifications updated: ${JSON.stringify(result)}`);
        return result;
    }
    // repositories/notifications.repo.ts
    async markAsRead(id) {
        try {
            console.log(`Marking notification ${id} as read`);
            const notification = await init_models_1.db.notifications.findOne({
                where: { notification_id: id, is_read: 0 }
            });
            if (!notification) {
                logger_1.logger.warn(`Notification with ID ${id} not found`);
                return null;
            }
            // อัปเดตเฉพาะ is_read = 1
            const [updatedRowsCount] = await init_models_1.db.notifications.update({ is_read: 1 }, {
                where: { notification_id: id },
            });
            if (updatedRowsCount === 0) {
                return null;
            }
            const updatedNotifications = await init_models_1.db.notifications.findByPk(id);
            return updatedNotifications; // คืนค่า object ที่อัปเดตแล้ว
        }
        catch (error) {
            logger_1.logger.error(`Error marking notification ${id} as read:`, error);
            throw error;
        }
    }
}
exports.NotificationsRepository = NotificationsRepository;
exports.notificationRepo = new NotificationsRepository();
//# sourceMappingURL=notifications.repo.js.map