"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const position_repo_1 = require("../repositories/position.repo");
const logger_1 = require("../utils/logger");
const ApiResponse_1 = require("../utils/ApiResponse");
class PositionController {
    /**
     * GET /api/positions
     * ดึงข้อมูลตำแหน่งงานทั้งหมดพร้อมการกรองและค้นหา
     */
    getPositions = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { searchText, limit, page, year, companyId, departmentId, getAllData } = req.query;
            // Validate parameters
            const validationErrors = this.validateQueryParams(req.query);
            if (validationErrors.length > 0) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid query parameters', validationErrors));
                return;
            }
            // เรียกใช้ service
            const result = await position_repo_1.positionRepo.findAllPositions(searchText, Number(limit), Number(page), Number(year), Number(companyId), Number(departmentId), getAllData === 'true');
            res.status(200).json(ApiResponse_1.ApiResponse.success('Positions retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getAllPositions controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving positions'));
        }
    });
    /**
     * GET /api/positions/:id
     * ดึงข้อมูลตำแหน่งงานตาม ID
     */
    getPositionById = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid position ID'));
                return;
            }
            const position = await position_repo_1.positionRepo.findPositionById(Number(id));
            if (!position) {
                res.status(404).json(ApiResponse_1.ApiResponse.error('Position not found'));
                return;
            }
            res.status(200).json(ApiResponse_1.ApiResponse.success('Position retrieved successfully', position));
        }
        catch (error) {
            logger_1.logger.error('Error in getPositionById controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving position'));
        }
    });
    /**
   * GET /api/positions/company/:companyId
   * ดึงข้อมูลตำแหน่งงานตาม Company ID
   */
    getPositionsByCompany = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { companyId } = req.params;
            const { limit, page, searchText } = req.query;
            if (!companyId || isNaN(Number(companyId))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid company ID'));
                return;
            }
            const result = await position_repo_1.positionRepo.findAllPositions(searchText, Number(limit), Number(page), undefined, Number(companyId), undefined, false);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Company positions retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getPositionsByCompany controller:', error);
            res.status(500).json({
                message: 'Internal server error while retrieving company positions',
                error
            });
        }
    });
    updatePosition = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            const positionData = req.body;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid position ID'));
                return;
            }
            const updatedPosition = await position_repo_1.positionRepo.updatePosition(Number(id), positionData);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Position updated successfully', updatedPosition));
        }
        catch (error) {
            logger_1.logger.error('Error in updatePosition controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while updating position'));
        }
    });
    deletePosition = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid position ID'));
                return;
            }
            await position_repo_1.positionRepo.deletePosition(Number(id));
            res.status(200).json(ApiResponse_1.ApiResponse.success('Position deleted successfully'));
        }
        catch (error) {
            logger_1.logger.error('Error in deletePosition controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while deleting position'));
        }
    });
    createPosition = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const positionData = req.body;
            const newPosition = await position_repo_1.positionRepo.createPosition(positionData);
            res.status(201).json(ApiResponse_1.ApiResponse.success('Position created successfully', newPosition));
        }
        catch (error) {
            logger_1.logger.error('Error in createPosition controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while creating position'));
        }
    });
    /**
     * GET /api/positions/department/:departmentId
     * ดึงข้อมูลตำแหน่งงานตาม Department ID
     */
    getPositionsByDepartment = (0, catchAsync_1.default)(async (req, res) => {
        try {
            const { departmentId } = req.params;
            const { limit, page, searchText } = req.query;
            if (!departmentId || isNaN(Number(departmentId))) {
                res.status(400).json(ApiResponse_1.ApiResponse.error('Invalid department ID'));
                return;
            }
            const result = await position_repo_1.positionRepo.findAllPositions(searchText, Number(limit), Number(page), undefined, undefined, Number(departmentId), false);
            res.status(200).json(ApiResponse_1.ApiResponse.success('Department positions retrieved successfully', result));
        }
        catch (error) {
            logger_1.logger.error('Error in getPositionsByDepartment controller:', error);
            res.status(500).json(ApiResponse_1.ApiResponse.error('Internal server error while retrieving department positions'));
        }
    });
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
        if (query.departmentId && (isNaN(Number(query.departmentId)) || Number(query.departmentId) < 1)) {
            errors.push('Department ID must be a positive number');
        }
        if (query.getAllData && !['true', 'false'].includes(query.getAllData)) {
            errors.push('getAllData must be true or false');
        }
        return errors;
    }
}
exports.default = new PositionController();
//# sourceMappingURL=position.controller.js.map