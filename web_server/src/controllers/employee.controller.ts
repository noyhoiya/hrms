
import { employeeRepo } from './../repositories/employee.repo';
import { Request, Response } from "express";
import { createResponse } from "../utils/response";
import { Op } from "sequelize";
import { logger } from "../utils/logger";
import { toNullIfEmpty } from '../utils/fk';
import { ApiResponse } from '../utils/ApiResponse';


export class employeeController {
 public getAllEmployees = async(req: Request, res: Response) => { 
    try {
        const {
                searchText,
                limit,
                page,
                year,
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
                companyId: Number(companyId),
                getAllData: getAllData === 'true'
            };
        // const parsedLimit = parseInt(String(limit), 10) || 10;
        // const parsedPage = parseInt(String(page), 10) || 1;
        // const parseYear = parseInt(String(year), 10);
        const response = await employeeRepo.findAllEmployees(
            options.search, 
            options.limit, 
            options.page, 
            options.year,
            options.companyId,
            options.getAllData 
                   );
        res.status(200).json({
            total: response.total,
            currentPage: response.currentPage,
            data: response.data,
            message: 'Employees fetched successfully'
        });
    } catch (error) {
        logger.error('Error fetching employees:', error);
        createResponse(res, 500, 'Internal server error');
    }
}

public getEmployeesByCompany = async (req: Request, res: Response) => {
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

            const result = await employeeRepo.findAllEmployees(options.search, 
            options.limit, 
            options.page, 
            options.companyId);
            res.status(200).json(ApiResponse.success('Employees retrieved successfully', result));

        } catch (error) {
            logger.error('Error in getEmployeesByCompany controller: ', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving notification'));
        }
    }

public getEmployeeById = async (req: Request, res: Response) => {
    try {
        const employeeId = req.params.id;
        const employee = await employeeRepo.findEmployeeById(Number(employeeId));

        if (!employee) {
            return createResponse(res, 404, 'Employee not found');
        }

        createResponse(res, 200, 'Employee fetched successfully', employee);
    } catch (error) {
        logger.error('Error fetching employee by ID:', error);
        createResponse(res, 500, 'Internal server error');
    }
}

public createEmployee = async (req: Request, res: Response) => {
    try {
        const employeeData = req.body;
        console.log('email =======', employeeData.email);
        const response = await employeeRepo.findEmployeeByEmail(employeeData.email);
        if (response) {
            return createResponse(res, 400, 'Employee with this email already exists');
        }
            employeeData.position_id   = toNullIfEmpty(employeeData.position_id);
            employeeData.department_id = toNullIfEmpty(employeeData.department_id);
            employeeData.manager_id    = toNullIfEmpty(employeeData.manager_id);

        const newEmployee = await employeeRepo.createEmployee(employeeData);
        createResponse(res, 201, 'Employee created successfully', newEmployee);
    } catch (error) {
        logger.error('Error creating employee:', error);
        createResponse(res, 500, 'Internal server error');
    }
}

public updateEmployee = async (req: Request, res: Response) => {
    try {
        const employeeId = req.params.id;
        const employeeData = req.body;

        const existingEmployee = await employeeRepo.findEmployeeById(Number(employeeId));
        if (!existingEmployee) {
            return createResponse(res, 404, 'Employee not found');
        }
        employeeData.position_id   = toNullIfEmpty(employeeData.position_id);
            employeeData.department_id = toNullIfEmpty(employeeData.department_id);
            employeeData.manager_id    = toNullIfEmpty(employeeData.manager_id);

        const updatedEmployee = await employeeRepo.updateEmployee(Number(employeeId), employeeData);
        createResponse(res, 200, 'Employee updated successfully', updatedEmployee);
    } catch (error) {
        logger.error('Error updating employee:', error);
        createResponse(res, 500, 'Internal server error');
    }
}

public deleteEmployee = async (req: Request, res: Response) => {
    try {
        const employeeId = req.params.id;
        const existingEmployee = await employeeRepo.findEmployeeById(Number(employeeId));
        if (!existingEmployee) {
            return createResponse(res, 404, 'Employee not found');
        }
        await employeeRepo.deleteEmployee(Number(employeeId));
        res.status(204).send();
    } catch (error) {
        logger.error('Error deleting employee:', error);
        createResponse(res, 500, 'Internal server error');
    }
}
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


export default new employeeController