import { Request, Response } from "express";
import catchAsync from "../utils/catchAsync";
import attendance_configService from "../services/attendance_config.service";
import { logger } from "../utils/logger";
import { ApiResponse } from "../utils/ApiResponse";
import { attendance_configCreationAttributes } from "../models/attendance_config";

class AttendanceConfigController {
    public createAttendanceConfig = catchAsync(async (req: Request, res: Response) => {
        try {
            const data: attendance_configCreationAttributes = req.body;
            const createData = {
                ...data,
                employee_id: typeof data.employee_id === 'object'
                ? data.employee_id || data.employee_id 
                : data.employee_id
            };

            const attendanceConfig = await attendance_configService.create(createData);
            res.status(201).json(ApiResponse.success('Attendance Config created successful', attendanceConfig));
        } catch (error) {
            logger.error('Error in createAttendanceConfig controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while creating attendance Config'))
        }
    })
    public getAttendanceConfigById = catchAsync(async (req: Request, res: Response) => {
        try {
            const { id } = req.params;

            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse.error('Invalid Attendance Config ID'));
                return;
            }

            const attendanceConfig = await attendance_configService.findById(Number(id));

            if (!attendanceConfig) {
                res.status(404).json(ApiResponse.error('Attendance Config not found'));
                return;
            }

            res.status(200).json(ApiResponse.success('Attendance Config Retrieved successfully', attendanceConfig));
        } catch (error) {
            logger.error('Error in getAttendanceConfigById controller: ', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving attendance record'));
        }
    })

    public getAttendanceConfigByComId = catchAsync(async (req: Request, res: Response) => {
        try {
            const { id } = req.params;

            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse.error('Invalid Attendance Config ID'));
                return;
            }

            const attendanceConfig = await attendance_configService.findByComId(Number(id));

            if (!attendanceConfig) {
                res.status(404).json(ApiResponse.error('Attendance Config not found'));
                return;
            }

            res.status(200).json(ApiResponse.success('Attendance Config Retrieved successfully', attendanceConfig));
        } catch (error) {
            logger.error('Error in getAttendanceConfigById controller: ', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving attendance record'));
        }
    })

    public updateAttendanceConfig = catchAsync(async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const data: attendance_configCreationAttributes = req.body;
            const updateAttendanceConfig = await attendance_configService.update(Number(id), data);
            res.status(200).json(ApiResponse.success('Attendance Config updated successfully', updateAttendanceConfig));
        } catch (error) {
            logger.error('Error in updateAttendanceConfig controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while updating Attendance Config'));
        }
    })
}

export default new AttendanceConfigController()