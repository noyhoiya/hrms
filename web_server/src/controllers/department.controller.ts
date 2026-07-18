import { Request, Response } from "express";
import catchAsync from "../utils/catchAsync";
import DepartmentService from "../services/department.service";
import { logger } from '../utils/logger';
import { ApiResponse } from "../utils/ApiResponse";
import { departmentCreationAttributes } from "../models/department";

class departmentController {
    public createDepartment = catchAsync(async (req: Request, res: Response) => {
        try {
            const data: departmentCreationAttributes = req.body;
            const newDepartment = await DepartmentService.create(data);
            res.status(201).json(ApiResponse.success('Department created successfully', newDepartment));
        } catch (error) {
            logger.error('Error in createDepartment controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while creating department'));
        }
    });

    public getDepartments = catchAsync(async (req: Request, res: Response) => {
        try {
            const {
                searchText,
                limit,
                page,
                year,
                companyId,
                getAllData
            } = req.query;

	    // ? ????? log query params
        logger.info('GET /departments - Query params:', {
            searchText,
            limit,
            page,
            year,
            companyId,
            getAllData
        });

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

            const result = await DepartmentService.findAll(options);
            res.status(200).json(ApiResponse.success('Departments retrieved successfully', result));
        } catch (error) {
             logger.error('Error in getAllDepartments controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving departments'))
        }
    })

    public getPositionsByCompany = catchAsync(async (req: Request, res: Response): Promise<void>  => {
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

            const result = await DepartmentService.findAll(options);

            res.status(200).json(ApiResponse.success('Company departments retrieved successfully', result));

        } catch (error) {
            logger.error('Error in getDepartmentByCompany controller:', error);
            res.status(500).json({
                message:'Internal server error while retrieving company departments',
                error
            });
        }
    });

    public getDepartmentById = catchAsync(async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;

            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse.error('Invalid department ID'));
                return;
            }

            const department = await DepartmentService.findById(Number(id));

            if (!department) {
                res.status(404).json(ApiResponse.error('Department not found'));
                return;
            }

            res.status(200).json(ApiResponse.success('Department retrieved successfully', department));
        } catch (error) {
            logger.error('Error in getDepartmentById controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving department'));
        }
    })

    public updateDepartment = catchAsync(async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const data: Partial<departmentCreationAttributes> = req.body;
            const updatedDepartment = await DepartmentService.update(Number(id), data);
            res.status(200).json(ApiResponse.success('Department updated successfully', updatedDepartment));
        } catch (error) {
            logger.error('Error in updateDepartment controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while updating department'));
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

export default new departmentController