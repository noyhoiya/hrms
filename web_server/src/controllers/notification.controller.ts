import { notificationsCreationAttributes } from '../models/notifications';
import { Request, Response } from "express";
import catchAsync from "../utils/catchAsync";
import { NotifyService } from "../services/notifications.service";
import { logger } from "../utils/logger";
import { ApiResponse } from '../utils/ApiResponse';

class NotificationsController {
    public createNotify = catchAsync(async (req: Request, res: Response) => {
        try {
            const data: notificationsCreationAttributes = req.body;
            const new_Notification = await NotifyService.create(data);
            res.status(200).json(ApiResponse.success('create Notifications successfully', new_Notification));
        } catch (error) {
            logger.error('Error in createNotify controller: ', error);
            res.status(500).json(ApiResponse.error('Internal server error while creating notification'));
        }
    });

    public getAllNotify = catchAsync(async (req: Request, res: Response) => {
        try {
            const {
                searchText,
                limit,
                page,
                year,
                recipientId,
                companyId,
                getAllData
            } = req.query;

            //Validate parameters 
            const validationErrors = this.validateQueryParams(req.query);
            if (validationErrors.length > 0) {
                res.status(400).json(ApiResponse.error('Invalid query parameters', validationErrors));
                return;
            }

            const options = {
                search: searchText as string,
                limit: Number(limit),
                page: Number(page),
                year: Number(year),
                recipientId: Number(recipientId),
                companyId: Number(companyId),
                getAllData: getAllData === 'true'
            };
            const result = await NotifyService.findAll(options);
            res.status(200).json(ApiResponse.success('Notification retrieved successfully', result));

        } catch (error) {
            logger.error('Error in getAllNotify controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving notification'));
        }
    })

    public getNotifyByCompany = catchAsync(async (req: Request, res: Response) => {
        try {
            const { companyId } = req.params;
            const { limit, page, searchText } = req.query;

            if (!companyId || isNaN(Number(companyId))) {
                res.status(400).json(ApiResponse.error('Invalid company ID'));
                return;
            }
            const options = {
                search: searchText as string,
                limit: Number(limit),
                page: Number(page),
                companyId: Number(companyId)
            };

            const result = await NotifyService.findAll(options);
            res.status(200).json(ApiResponse.success('Notifications retrieved successfully', result));

        } catch (error) {
            logger.error('Error in getNotifyByCompany controller: ', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving notification'));
        }
    })

    public getNotifyById = catchAsync(async (req: Request, res: Response) => {
        try {
            const { id } = req.params;

            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse.error('Invalid Notifications ID'));
                return;
            }

            const notifications = await NotifyService.findById(Number(id));

            if (!notifications) {
                res.status(200).json(ApiResponse.success('Notifications retrieved successfully', notifications));
            }
        } catch (error) {
            logger.error('Error in getNotifyById controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving Notifications'));
        }
    })

    public getNewNotify = catchAsync(async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const compIdRaw = req.query.compId;
            const compId = compIdRaw !== undefined ? Number(compIdRaw) : undefined;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse.error('Invalid Notifications ID'));
                return;
            }

            const notifications = await NotifyService.find_Notification_New(Number(id), Number(compId));
            return res
                .status(200)
                .json(
                    ApiResponse.success(
                        'Notifications retrieved successfully',
                        notifications ?? []
                    )
                );
        } catch (error) {
            logger.error('Error in getNewNotify controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving Notifications'));
        }
    })

    public getReadNotify = catchAsync(async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const compIdRaw = req.query.compId;
            const compId = compIdRaw !== undefined ? Number(compIdRaw) : undefined;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse.error('Invalid Notifications ID'));
                return;
            }

            const notifications = await NotifyService.find_Notification_Read(Number(id), Number(compId));
            return res
                .status(200)
                .json(
                    ApiResponse.success(
                        'Notifications retrieved successfully',
                        notifications ?? []
                    )
                );
        } catch (error) {
            logger.error('Error in getReadNotify controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving Notifications'));
        }
    })

    public updateNotify = catchAsync(async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const data: Partial<notificationsCreationAttributes> = req.body;
            const update_notify = await NotifyService.update_notification(Number(id), data);
            res.status(200).json(ApiResponse.success('Notification updated successfully', update_notify));
        } catch (error) {
            logger.error('Error in updateNotify controller: ', error);
            res.status(500).json(ApiResponse.error('Internal server error while updating Notifications'));
        }
    })

    // controllers/notification.controller.ts

    public markAsRead = catchAsync(async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            // ตรวจสอบว่า id เป็นตัวเลข
            if (!id || isNaN(Number(id))) {
                return res.status(400).json(ApiResponse.error('Invalid Notification ID'));
            }
            const notificationId = Number(id);
            // เรียก service เพื่ออัปเดต
            const updatedNotification = await NotifyService.markAsRead(notificationId);
            if (!updatedNotification) {
                return res.status(404).json(ApiResponse.error('Notification not found'));
            }
            return res
                .status(200)
                .json(ApiResponse.success('Notification marked as read', updatedNotification));

        } catch (error) {
            logger.error('Error in markAsRead controller:', error);
            return res.status(500).json(ApiResponse.error('Internal server error'));
        }
    });
    /**
         * Validate query parameters
         */
    private validateQueryParams(query: any): string[] {
        const errors: string[] = [];

        if (query.limit && (isNaN(Number(query.limit)) || Number(query.limit) < 1)) {
            errors.push('Limit must be a positive number');
        }

        if (query.page && (isNaN(Number(query.page)) || Number(query.page) < 1)) {
            errors.push('Page must be a positive number');
        }

        if (query.year && (isNaN(Number(query.year)) || Number(query.year) < 1900 || Number(query.year) > new Date().getFullYear() + 10)) {
            errors.push('Year must be a valid year');
        }

        if (query.companyId && (isNaN(Number(query.companyId)) || Number(query.companyId) < 1)) {
            errors.push('Company ID must be a positive number');
        }

        if (query.getAllData && !['true', 'false'].includes(query.getAllData)) {
            errors.push('getAllData must be true or false');
        }

        return errors;
    }
}

export default new NotificationsController();