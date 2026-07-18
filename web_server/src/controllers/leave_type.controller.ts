import { leave_type } from './../models/leave_type';
import { Request, Response } from 'express';
import catchAsync from '../utils/catchAsync';
import leave_typeService from '../services/leave_type.service';
import { logger } from '../utils/logger';
import { ApiResponse } from '../utils/ApiResponse';
import { leave_typeCreationAttributes } from '../models/leave_type';

class leaveTypeController {
    public createLeaveType = catchAsync(async (req: Request, res: Response) => {
        try {
            const data: leave_typeCreationAttributes = req.body;
            const newLeave_type = await leave_typeService.create(data);
            res.status(201).json(ApiResponse.success('Leave Type created successfully', newLeave_type));
        } catch (error) {
            logger.error('Error in createLeaveType controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while creating leaveType'));
        }
    });

    public getLeaveTypes =catchAsync(async (req: Request, res: Response) => {
        try {
            const {
                searchText,
                limit,
                page,
                year,
                companyId,
                getAllData
            } = req.query;

            // Validate parameters
            const validationErrors = this.validateQueryParams(req.query);
            if (validationErrors.length > 0) {
                res.status(400).json(
                    ApiResponse.error('Invalid query parameters', validationErrors)
                );
                return;
            }

            const options = {
                search: searchText as string,
                limit: Number(limit),
                page: Number(page),
                year: Number(year),
                companyId: Number(companyId),
                getAllData: getAllData === 'true'
            };

            const result = await leave_typeService.findAll(options);
            res.status(200).json(ApiResponse.success('Leave_Type retrieved successfully', result));
        } catch (error) {
            logger.error('Error in getAllLeaveType controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving leave_types'));
        }
    });

    public getLeaveTypeByCompany =catchAsync(async (req: Request, res: Response) => {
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

            const result = await leave_typeService.findAll(options);

            res.status(200).json(ApiResponse.success('Company Leave_Type retrieved successfully', result));

        } catch (error) {
            logger.error('Error in getLeaveTypeByCompany controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving company Leave_Type'));
        }
    });

    public getLeaveTypeById = catchAsync(async (req: Request, res: Response) => {
        try {
            const { id } = req.params;

            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse.error('Invalid department ID'));
                return;
            }

            const leave_type = await leave_typeService.findById(Number(id));

            if (!leave_type) {
                res.status(404).json(ApiResponse.error('Leave_Type not found'));
                return;
            }

            res.status(200).json(ApiResponse.success('Leave_Type retrieved successfully', leave_type));
        } catch (error) {
            logger.error('Error in getLeaveTypeById controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving leave_type'));
        }
    });

    public updateLeaveType = catchAsync(async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const data: Partial<leave_typeCreationAttributes> = req.body;
            const updateLeaveType = await leave_typeService.update(Number(id), data);
            res.status(200).json(ApiResponse.success('Leave Type updated successfully', updateLeaveType));
        } catch (error) {
            logger.error('Error in updateLeaveType controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while updating leave type'));
        }
    })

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

export default new leaveTypeController