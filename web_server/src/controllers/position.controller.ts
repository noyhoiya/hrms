import { Request, Response } from 'express';
import catchAsync from '../utils/catchAsync';
import { positionRepo } from '../repositories/position.repo';
import { logger } from '../utils/logger';
import { ApiResponse } from '../utils/ApiResponse';

class PositionController {
    /**
     * GET /api/positions
     * ดึงข้อมูลตำแหน่งงานทั้งหมดพร้อมการกรองและค้นหา
     */
    public getPositions = catchAsync(async (req: Request, res: Response) => {
        try {
            const {
                searchText,
                limit,
                page,
                year,
                companyId,
                departmentId,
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


                        // เรียกใช้ service
            const result = await positionRepo.findAllPositions(
                searchText as string,
                Number(limit),
                Number(page),
                Number(year),
                Number(companyId),
                Number(departmentId),
                getAllData === 'true'
            );
            res.status(200).json(ApiResponse.success('Positions retrieved successfully', result));
        } catch (error) {
            logger.error('Error in getAllPositions controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving positions'))
        }
    })

    /**
     * GET /api/positions/:id
     * ดึงข้อมูลตำแหน่งงานตาม ID
     */
    public getPositionById = catchAsync(async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;

            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse.error('Invalid position ID'));
                return;
            }

            const position = await positionRepo.findPositionById(Number(id));

            if (!position) {
                res.status(404).json(ApiResponse.error('Position not found'));
                return;
            }

            res.status(200).json(ApiResponse.success('Position retrieved successfully', position));

        } catch (error) {
            logger.error('Error in getPositionById controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving position'));
        }
    });
      /**
     * GET /api/positions/company/:companyId
     * ดึงข้อมูลตำแหน่งงานตาม Company ID
     */
    public getPositionsByCompany = catchAsync(async (req: Request, res: Response) => {
        try {
            const { companyId } = req.params;
            const { limit, page, searchText } = req.query;

            if (!companyId || isNaN(Number(companyId))) {
                res.status(400).json(ApiResponse.error('Invalid company ID'));
                return;
            }

            const result = await positionRepo.findAllPositions(
                searchText as string,
                Number(limit),
                Number(page),
                undefined,
                Number(companyId),
                undefined,
                false
            );

            res.status(200).json(ApiResponse.success('Company positions retrieved successfully', result));

        } catch (error) {
            logger.error('Error in getPositionsByCompany controller:', error);
            res.status(500).json({
                message:'Internal server error while retrieving company positions',
                error
            });
        }
    })
    public updatePosition = catchAsync(async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const positionData = req.body;

            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse.error('Invalid position ID'));
                return;
            }
            const updatedPosition = await positionRepo.updatePosition(Number(id), positionData);
            res.status(200).json(ApiResponse.success('Position updated successfully', updatedPosition));
        } catch (error) {
            logger.error('Error in updatePosition controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while updating position'));
        }
    });

    public deletePosition = catchAsync(async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse.error('Invalid position ID'));
                return;
            }
            await positionRepo.deletePosition(Number(id));
            res.status(200).json(ApiResponse.success('Position deleted successfully'));
        } catch (error) {
            logger.error('Error in deletePosition controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while deleting position'));
        }   
    });
    public createPosition = catchAsync(async (req: Request, res: Response) => {
        try {
            const positionData = req.body;
            const newPosition = await positionRepo.createPosition(positionData);
            res.status(201).json(ApiResponse.success('Position created successfully', newPosition));
        } catch (error) {
            logger.error('Error in createPosition controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while creating position'));
        }
    });
    /**
     * GET /api/positions/department/:departmentId
     * ดึงข้อมูลตำแหน่งงานตาม Department ID
     */
    public getPositionsByDepartment = catchAsync(async (req: Request, res: Response): Promise<void> => {
        try {
            const { departmentId } = req.params;
            const { limit, page, searchText } = req.query;

            if (!departmentId || isNaN(Number(departmentId))) {
                res.status(400).json(ApiResponse.error('Invalid department ID'));
                return;
            }

            const result = await positionRepo.findAllPositions(
                searchText as string,
                Number(limit),
                Number(page),
                undefined,
                undefined,
                Number(departmentId),
                false
            );

            res.status(200).json(ApiResponse.success('Department positions retrieved successfully', result));

        } catch (error) {
            logger.error('Error in getPositionsByDepartment controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving department positions'));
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

        if (query.departmentId && (isNaN(Number(query.departmentId)) || Number(query.departmentId) < 1)) {
            errors.push('Department ID must be a positive number');
        }

        if (query.getAllData && !['true', 'false'].includes(query.getAllData)) {
            errors.push('getAllData must be true or false');
        }

        return errors;
    }
}

export default new PositionController()