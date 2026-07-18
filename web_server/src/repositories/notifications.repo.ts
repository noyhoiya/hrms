import { db } from '../models/init-models';
import { notifications, notificationsCreationAttributes } from '../models/notifications';
import { logger } from '../utils/logger';
import { Op, Sequelize, QueryTypes } from 'sequelize';


export class NotificationsRepository {
    async create(data: notificationsCreationAttributes) {
        try {
            const New_notification = await db.notifications.create(data);
            logger.info(`Notification created: ${JSON.stringify(New_notification)}`);
            return New_notification;
        } catch (error) {
            logger.error(`Error creating notifications: `, error);
            throw error;
        }
    }
    async findAll(searchText?: string,
        limit?: number,
        page?: number,
        year?: number,
        recipientId?: number,
        companyId?: number,
        getAllData?: boolean) {
        const parsedLimit = limit && limit > 0 ? Math.min(limit, 100) : 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit!;

        let whereConditions: string[] = [];
        let queryParams: any[] = [];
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
            const searchConditions: string[] = [];

            // Text Search in approver_order, status, rejection_reason
            searchConditions.push(`no.type LIKE ?`);
            queryParams.push(`%${trimmedSearchText}%`);

            searchConditions.push(`no.message LIKE ?`);
            queryParams.push(`%${trimmedSearchText}%`);

            searchConditions.push(`no.data LIKE ?`);
            queryParams.push(`%${trimmedSearchText}%`);

            const qLower = trimmedSearchText.toLowerCase();
            const isReadMap: Record<string, 0 | 1> = {
                'read': 1, 'true': 1, '1': 1, 'yes': 1,
                'unread': 0, 'false': 0, '0': 0, 'no': 0,
            }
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
            const countResult = await db.sequelize.query(countQuery, {
                replacements: queryParams,
                type: QueryTypes.SELECT
            });
            const totalCount = (countResult[0] as any).total;

            // Add pagination to main query
            if (!getAllData) {
                selectQuery += `    LIMIT ? OFFSET ?`;
                queryParams.push(parsedLimit, offset);
            }

            console.log('SQL Query:', selectQuery);
            console.log('Query Params:', queryParams);

            // Execute main Query
            const results = await db.sequelize.query(selectQuery, {
                replacements: queryParams,
                type: QueryTypes.SELECT
            });

            return {
                data: results,
                total: totalCount,
                currentPage: getAllData ? null : parsedPage,
                totalPages: getAllData ? null : Math.ceil(totalCount / parsedLimit!),
                hasNextPage: getAllData ? false : parsedPage * parsedLimit! < totalCount,
                hasPreviousPage: getAllData ? false : parsedPage > 1
            };
        } catch (error) {
            logger.error(`Error finding Notifications: ${error}`);
            throw error;
        }

    }
    async find_New_coming(recipientId: number, companyId?: number) {

        // ตรวจพารามิเตอร์เบื้องต้น
        if (!recipientId || recipientId <= 0) {
            throw new Error('recipientId is required');
        }

        let whereConditions: string[] = [];
        let queryParams: any[] = [];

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
        queryParams.push(0)

        // Add WHERE clause if conditions exist
        if (whereConditions.length > 0) {
            selectQuery += ` WHERE ${whereConditions.join(' AND ')}`;
        }

        //  Add ORDER By
        selectQuery += ` ORDER BY no.created_at DESC`;

        console.log('SQL Query:', selectQuery);
        console.log('Query Params:', queryParams);
        // Execute main Query
        const results = await db.sequelize.query(selectQuery, {
            replacements: queryParams,
            type: QueryTypes.SELECT
        });
        if (!results) {
            logger.error('Error finding notifications not found');
            return null
        }
        logger.info(`Notifications found: ${JSON.stringify(results)}`);
        return results;
    }

    async find_Read(recipientId: number, companyId?: number) {
        // ตรวจพารามิเตอร์เบื้องต้น
        if (!recipientId || recipientId <= 0) {
            throw new Error('recipientId is required');
        }
        let whereConditions: string[] = [];
        let queryParams: any[] = [];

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
        queryParams.push(1)

        // Add WHERE clause if conditions exist
        if (whereConditions.length > 0) {
            selectQuery += ` WHERE ${whereConditions.join(' AND ')}`;
        }

        //  Add ORDER By
        selectQuery += ` ORDER BY no.created_at DESC`;

        console.log('SQL Query:', selectQuery);
        console.log('Query Params:', queryParams);
        // Execute main Query
        const results = await db.sequelize.query(selectQuery, {
            replacements: queryParams,
            type: QueryTypes.SELECT
        });
        if (!results) {
            logger.error('Error finding notifications not found');
            return null
        }
        logger.info(`Notifications found: ${JSON.stringify(results)}`);
        return results;
    }

    async findById(id: number): Promise<notifications | null> {
        const result = await db.notifications.findOne({
            where: { notification_id: id, is_read: 0 }
        })
        if (!result) {
            logger.error('Error finding notifications not found');
            return null
        }
        logger.info(`Notifications found: ${JSON.stringify(result)}`);
        return result;
    }

    async update(id: number, data: Partial<notificationsCreationAttributes>): Promise<notifications | null> {
        const notification = await this.findById(id);
        if (!notification) {
            logger.error(`Notifications with ID ${id} not found`);
            return null;
        }
        const result = await notification.update(data, {
            where: { notification_id: id, is_read: 0 },
            // returning: true
        });
        logger.info(`Notifications updated: ${JSON.stringify(result)}`);
        return result;
    }

    // repositories/notifications.repo.ts

    async markAsRead(id: number): Promise<notifications | null> {
        try {

            console.log(`Marking notification ${id} as read`);
            const notification = await db.notifications.findOne({
                where: { notification_id: id, is_read: 0 }
            });
            if (!notification) {
                logger.warn(`Notification with ID ${id} not found`);
                return null;
            }
            // อัปเดตเฉพาะ is_read = 1
            const [updatedRowsCount] = await db.notifications.update(
                { is_read: 1 },
                {
                    where: { notification_id: id },
                }
            );
            if (updatedRowsCount === 0) {
                return null;
            }

            const updatedNotifications = await db.notifications.findByPk(id);
            return updatedNotifications; // คืนค่า object ที่อัปเดตแล้ว
        } catch (error) {
            logger.error(`Error marking notification ${id} as read:`, error);
            throw error;
        }
    }
}

export const notificationRepo = new NotificationsRepository();