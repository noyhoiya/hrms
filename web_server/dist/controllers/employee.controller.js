"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.employeeController = void 0;
const employee_repo_1 = require("./../repositories/employee.repo");
const response_1 = require("../utils/response");
const logger_1 = require("../utils/logger");
const fk_1 = require("../utils/fk");
const ApiResponse_1 = require("../utils/ApiResponse");
class employeeController {
    getAllEmployees = async (req, res) => {
        try {
            const { searchText, limit, page, year, companyId, getAllData } = req.query;
            //Validate parameters 
            const validationErrors = this.validateQueryParams(req.query);
            if (validationErrors.length > 0) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid query parameters', validationErrors));
                return;
            }
            const options = {
                search: searchText,
                limit: Number(limit),
                page: Number(page),
                year: Number(year),
                companyId: Number(companyId),
                getAllData: getAllData === 'true'
            };
            // const parsedLimit = parseInt(String(limit), 10) || 10;
            // const parsedPage = parseInt(String(page), 10) || 1;
            // const parseYear = parseInt(String(year), 10);
            const response = await employee_repo_1.employeeRepo.findAllEmployees(options.search, options.limit, options.page, options.year, options.companyId, options.getAllData);
            res.status(200).json({
                total: response.total,
                currentPage: response.currentPage,
                data: response.data,
                message: 'Employees fetched successfully'
            });
        }
        catch (error) {
            logger_1.logger.error('Error fetching employees:', error);
            (0, response_1.createResponse)(res, 500, 'Internal server error');
        }
    };
    getEmployeesByCompany = async (req, res) => {
        try {
            const { companyId } = req.params;
            const { limit, page, searchText } = req.query;
            if (!companyId || isNaN(Number(companyId))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid company ID'));
                return;
            }
            const options = {
                search: searchText,
                limit: Number(limit),
                page: Number(page),
                companyId: Number(companyId)
            };
            const result = await employee_repo_1.employeeRepo.findAllEmployees(options.search, options.limit, options.page, options.companyId);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Employees retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getEmployeesByCompany controller: ', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving notification'));
        }
    };
    getEmployeeById = async (req, res) => {
        try {
            const employeeId = req.params.id;
            const employee = await employee_repo_1.employeeRepo.findEmployeeById(Number(employeeId));
            if (!employee) {
                return (0, response_1.createResponse)(res, 404, 'Employee not found');
            }
            (0, response_1.createResponse)(res, 200, 'Employee fetched successfully', employee);
        }
        catch (error) {
            logger_1.logger.error('Error fetching employee by ID:', error);
            (0, response_1.createResponse)(res, 500, 'Internal server error');
        }
    };
    createEmployee = async (req, res) => {
        try {
            const employeeData = req.body;
            console.log('email =======', employeeData.email);
            const response = await employee_repo_1.employeeRepo.findEmployeeByEmail(employeeData.email);
            if (response) {
                return (0, response_1.createResponse)(res, 400, 'Employee with this email already exists');
            }
            employeeData.position_id = (0, fk_1.toNullIfEmpty)(employeeData.position_id);
            employeeData.department_id = (0, fk_1.toNullIfEmpty)(employeeData.department_id);
            employeeData.manager_id = (0, fk_1.toNullIfEmpty)(employeeData.manager_id);
            const newEmployee = await employee_repo_1.employeeRepo.createEmployee(employeeData);
            (0, response_1.createResponse)(res, 201, 'Employee created successfully', newEmployee);
        }
        catch (error) {
            logger_1.logger.error('Error creating employee:', error);
            (0, response_1.createResponse)(res, 500, 'Internal server error');
        }
    };
    updateEmployee = async (req, res) => {
        try {
            const employeeId = req.params.id;
            const employeeData = req.body;
            const existingEmployee = await employee_repo_1.employeeRepo.findEmployeeById(Number(employeeId));
            if (!existingEmployee) {
                return (0, response_1.createResponse)(res, 404, 'Employee not found');
            }
            employeeData.position_id = (0, fk_1.toNullIfEmpty)(employeeData.position_id);
            employeeData.department_id = (0, fk_1.toNullIfEmpty)(employeeData.department_id);
            employeeData.manager_id = (0, fk_1.toNullIfEmpty)(employeeData.manager_id);
            const updatedEmployee = await employee_repo_1.employeeRepo.updateEmployee(Number(employeeId), employeeData);
            (0, response_1.createResponse)(res, 200, 'Employee updated successfully', updatedEmployee);
        }
        catch (error) {
            logger_1.logger.error('Error updating employee:', error);
            (0, response_1.createResponse)(res, 500, 'Internal server error');
        }
    };
    deleteEmployee = async (req, res) => {
        try {
            const employeeId = req.params.id;
            const existingEmployee = await employee_repo_1.employeeRepo.findEmployeeById(Number(employeeId));
            if (!existingEmployee) {
                return (0, response_1.createResponse)(res, 404, 'Employee not found');
            }
            await employee_repo_1.employeeRepo.deleteEmployee(Number(employeeId));
            res.status(204).send();
        }
        catch (error) {
            logger_1.logger.error('Error deleting employee:', error);
            (0, response_1.createResponse)(res, 500, 'Internal server error');
        }
    };
    /**
        * Validate query parameters
        */
    validateQueryParams(query) {
        const errors = [];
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
exports.employeeController = employeeController;
exports.default = new employeeController;
//# sourceMappingURL=employee.controller.js.map