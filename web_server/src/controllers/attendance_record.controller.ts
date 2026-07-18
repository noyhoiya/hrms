import { SendEmailInput } from './../services/sendmail.service';
import { Request, Response } from "express";
import catchAsync from "../utils/catchAsync";
import { attendanceRecordRepo } from "../repositories/attendance_record.repo";
import { logger } from '../utils/logger';
import { ApiResponse } from "../utils/ApiResponse";
import { IAttendanceRecord } from "../interfaces/attendance_record";
import { employeeRepo } from "../repositories/employee.repo";
// import { getClientPublicIP, getPublicIPOnly } from "../services/ip.services"
import attendance_configService from "../services/attendance_config.service";
import * as geolib from 'geolib';

interface AttendanceRecordInput {
    //employeeId?: string | number | { id: number };
    employee_id?: string | number | { id: number };
    latitude: string | number;
    longitude: string | number;
}

function isPrivateIP(ip: string): boolean {
    const privateRanges = [
        /^10\./, // 10.0.0.0/8
        /^172\.(1[6-9]|2[0-9]|3[0-1])\./, // 172.16.0.0/12
        /^192\.168\./ // 192.168.0.0/16
    ];
    return privateRanges.some(range => range.test(ip));
}

function isValidDate(d: any): d is Date {
    return d instanceof Date && !isNaN(d.getTime());
}

class AttendanceRecordController {
    public createAttendanceRecord = catchAsync(async (req: Request, res: Response) => {
        try {
            const data: AttendanceRecordInput = req.body;
            // Validate input
            if (!data.employee_id) {
                return res.status(400).json(ApiResponse.error('ຕ້ອງກຳນົດລະຫັດ employee_id'));
            }
            // Check if employee already clocked in today
            const today = new Date().toISOString().slice(0, 10);
            const existingRecord = await attendanceRecordRepo.findRecordByEmployeeAndDate(
                Number(data.employee_id),
                today
            );
            console.log('exists data: ', existingRecord);
            if (existingRecord) {
                return res.status(400).json(ApiResponse.error('ພະນັກງານກົດເຂົ້າວຽກສຳເລັດແລ້ວມື້ນີ້'));
            }
            // Extract and clean client IP
            let clientIP = req.ip || req.connection.remoteAddress || 'Unknown';
            if (clientIP.startsWith('::ffff:')) {
                clientIP = clientIP.replace('::ffff:', '');
            }
            const forwardedFor = req.headers['x-forwarded-for'];
            if (forwardedFor) {
                clientIP = Array.isArray(forwardedFor)
                    ? forwardedFor[0].trim()
                    : forwardedFor.split(',')[0].trim();
            }

            // Validate IP (optional)
            if (!clientIP || clientIP === 'Unknown') {
                return res.status(400).json({ success: false, message: 'Unable to determine client IP' });
            }
            console.log('my ip address is : ', clientIP)

            const employeeData = await employeeRepo.findEmployeeById(Number(data.employee_id))
            const plainApp = employeeData?.get({ plain: true });

            const getConfig = await attendance_configService.findByComId(Number(plainApp?.company_id));
            const PlainConfig = getConfig?.get({ plain: true });
            if (!PlainConfig) {
                return res.status(404).json(ApiResponse.error('ບໍ່ພົບຂໍ້ມູນການຕັ້ງຄ່າ attendance'));
            }

            const workStart = '08:00';
            const [startH, startM] = workStart.split(':').map((v: string) => Number(v) || 0);

            const now = new Date();
            console.log("Server now() UTC:", now.toString());

            // Convert to Laos time
            const laosOffset = 7 * 60 * 60 * 1000; // 7 hours in milliseconds
            const nowLaos = new Date(now.getTime() + laosOffset);
            console.log("Laos local time:", nowLaos.toISOString());

            // Create clock-in time using Date.UTC() to store as UTC
            const clockIn = new Date(Date.UTC(
                nowLaos.getUTCFullYear(),
                nowLaos.getUTCMonth(),
                nowLaos.getUTCDate(),
                nowLaos.getUTCHours(),
                nowLaos.getUTCMinutes(),
                0,
                0
            ));

            console.log('clockIn time (stored as UTC):', clockIn.toISOString());

            // Create start time using Date.UTC() - both must use same method
            const startOfToday = new Date(Date.UTC(
                nowLaos.getUTCFullYear(),
                nowLaos.getUTCMonth(),
                nowLaos.getUTCDate(),
                startH,
                startM,
                0,
                0
            ));
            console.log('startOfToday time is: ', startOfToday);
            // const startTimeToday = new Date(startOfToday);
            // startTimeToday.setHours(startH, startM, 0, 0);

            const diffMs = clockIn.getTime() - startOfToday.getTime();
            console.log('diffMs is: ', diffMs);
            const diffMin = Math.round(diffMs / 60000);
            console.log('diffMin is: ', diffMin);

            const late_minutes = diffMin > 0 ? diffMin : 0;
            // const early_departure_minutes = diffMin < 0 ? Math.abs(diffMin) : 0;
            // ✅ SUBTRACT 7 hours for DB storage (Sequelize will add it back)
            const clockInForDB = new Date(clockIn.getTime() - laosOffset);
            console.log('clockIn for DB (UTC):', clockInForDB.toISOString());

            const option: Partial<IAttendanceRecord> = {
                employee_id: Number(data.employee_id),
                date: new Date().toISOString().slice(0, 10),
                clock_in: clockInForDB,
                status: 'Present',
                notes: 'Clock-in successful',
                late_minutes,
                // early_departure_minutes,
            }
            let isValidClockIn = false;
            let distanceInMeters = 0;

            if (!isPrivateIP(clientIP) && clientIP === PlainConfig.con_ip_address) {
                isValidClockIn = true;
                option.notes = 'Clock-in via matching IP';
            } else if (isPrivateIP(clientIP)) {
                isValidClockIn = true;
                option.notes = 'Clock-in via Private IP';
            }
            else {
                if (!PlainConfig?.con_office_latitude || !PlainConfig?.con_office_longitude || !data.latitude || !data.longitude) {
                    return res.status(400).json(ApiResponse.error('Missing required location data'));
                }
                const officeLocation = {
                    latitude: Number(PlainConfig?.con_office_latitude),
                    longitude: Number(PlainConfig?.con_office_longitude)
                };

                const userLocation = {
                    latitude: Number(data.latitude),
                    longitude: Number(data.longitude)  // Fixed: longtitude -> longitude
                };
                if (isNaN(officeLocation.latitude) || isNaN(officeLocation.longitude) || isNaN(userLocation.latitude) || isNaN(userLocation.longitude)) {
                    return res.status(400).json(ApiResponse.error('Invalid location coordinates'));
                }
                const allowedRadiusMeters = 50;
                distanceInMeters = geolib.getDistance(
                    officeLocation,
                    userLocation
                );

                if (distanceInMeters <= allowedRadiusMeters) {
                    isValidClockIn = true;
                    option.notes = `Clock-in via location (distance: ${distanceInMeters.toFixed(2)} meters)`;
                }
            }

            if (isValidClockIn) {
                const attendanceRecord = await attendanceRecordRepo.createRecord(option);
                return res.status(201).json(ApiResponse.success(`ເຊັກອິນສຳເລັດ! (ໄລຍະຫ່າງ: ${distanceInMeters.toFixed(2)} ແມັດ)`, {
                    attendanceRecord,
                    distance: distanceInMeters.toFixed(2)
                }))
            } else {
                return res.status(400).json(ApiResponse.error(`ເຊັກອິນບໍ່ສຳເລັດ! ເຈົ້າຢູ່ຫ່າງຈາກສຳນັກງານ ${distanceInMeters.toFixed(2)} ແມັດ`, {
                    distance: distanceInMeters.toFixed(2)
                }))
            }

        } catch (error) {
            logger.error('Error in createAttendanceRecord controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while creating attendance Record'));
        }
    })

    public getAttendances = catchAsync(async (req: Request, res: Response) => {
        try {
            const {
                searchText,
                limit,
                page,
                year,
                companyId,
                getAllData
            } = req.query;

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

            const result = await attendanceRecordRepo.findAllRecord(options.search, options.limit, options.page, options.year, options.companyId, options.getAllData);
            res.status(200).json(ApiResponse.success('Attendance Record retrieved successfully', result))
        } catch (error) {
            logger.error('Error in getAttendances controller:', error)
            res.status(500).json(ApiResponse.error('internal server error while retrieving attendance records'))
        }
    })
    public getAttendanceRecordByCompany = catchAsync(async (req: Request, res: Response): Promise<void> => {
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

            const result = await attendanceRecordRepo.findAllRecord(options.search, options.limit, options.page, options.companyId);

            res.status(200).json(ApiResponse.success('Attendance Record retrieved successfully', result));

        } catch (error) {
            logger.error('Error in getAttendanceRecordByCompany controller:', error);
            res.status(500).json({
                message: 'Internal server error while retrieving attendance records',
                error
            });
        }
    });
    public getAttendanceRecordById = catchAsync(async (req: Request, res: Response) => {
        try {
            const { id } = req.params;

            if (!id || isNaN(Number(id))) {
                res.status(400).json(ApiResponse.error('Invalid Attendance Record ID'));
                return;
            }

            const attendanceRecord = await attendanceRecordRepo.findRecordById(Number(id));

            if (!attendanceRecord) {
                res.status(404).json(ApiResponse.error('Attendance Record not found'));
                return;
            }

            res.status(200).json(ApiResponse.success('Attendance Record retrieved successfully', attendanceRecord))
        } catch (error) {
            logger.error('Error in getAttendanceRecordById controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving attendance record'));
        }
    })

    public getAttendanceRecordByEmpId = catchAsync(async (req: Request, res: Response) => {
        try {
            const { employee_id } = req.params;

            if (!employee_id || isNaN(Number(employee_id))) {
                res.status(400).json(ApiResponse.error('Invalid Attendance Record ID'));
                return;
            }

            const attendanceRecord = await attendanceRecordRepo.findRecordByEmployee(Number(employee_id));

            if (!attendanceRecord) {
                res.status(404).json(ApiResponse.error('Attendance Record not found'));
                return;
            }

            res.status(200).json(ApiResponse.success('Attendance Record retrieved successfully', attendanceRecord))
        } catch (error) {
            logger.error('Error in getAttendanceRecordById controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving attendance record'));
        }
    })

    public clockOut = catchAsync(async (req: Request, res: Response) => {

        const data: AttendanceRecordInput = req.body;
        // Validate input
        if (!data.employee_id) {
            return res.status(400).json(ApiResponse.error('ຕ້ອງກຳນົດລະຫັດ employee_id'));
        }
        // Check if employee already clocked in today
        const today = new Date().toISOString().slice(0, 10);
        const existingRecord = await attendanceRecordRepo.findRecordByEmployeeAndDate(
            Number(data.employee_id),
            today
        );
        console.log('exists data: ', existingRecord);
        if (!existingRecord) {
            return res.status(400).json(ApiResponse.error('ພະນັກງານບໍ່ໄດ້ກົດເຂົ້າວຽກມື້ນີ້ເທື່ອ'));
        }

        const plain = existingRecord.get({ plain: true });

        if (plain.clock_out) {
            // 409 = already done
            return res.status(409).json(ApiResponse.error('ມື້ນີ້ເຈົ້າໄດ້ເຊັກເອົ້າແລ້ວ'));
        }
        // Extract and clean client IP
        if (!isValidDate(plain.clock_in)) {
            return res.status(500).json(ApiResponse.error('Invalid or missing clock-in time'));
        }
        let clockIn = plain.clock_in; // Now safely typed as Date

        console.log('clockIn for DB (UTC):', clockIn.toISOString());
        let clockOut = new Date();
        const laosOffset = 7 * 60 * 60 * 1000; // 7 hours in milliseconds
        const nowClockOut = new Date(clockOut.getTime() + laosOffset);
        // เพราะตอนดึงจาก DB มันถูกแปลงเป็น UTC แล้ว เราต้องบวก offset กลับ
        const clockInLaos = new Date(new Date(clockIn).getTime() + laosOffset);
        console.log("Laos local time for clockOut:", nowClockOut.toISOString());
        // for calculation
        const clockOutForCalc = new Date(Date.UTC(
            nowClockOut.getUTCFullYear(),
            nowClockOut.getUTCMonth(),
            nowClockOut.getUTCDate(),
            nowClockOut.getUTCHours(),
            nowClockOut.getUTCMinutes(),
            0,
            0
        ));
        // for DB storage
        clockOut = new Date(clockOutForCalc.getTime() - laosOffset);

        console.log('Last clockOut for DB (UTC):', clockOut.toISOString());
        let clientIP = req.ip || req.connection.remoteAddress || 'Unknown';
        if (clientIP.startsWith('::ffff:')) {
            clientIP = clientIP.replace('::ffff:', '');
        }
        const forwardedFor = req.headers['x-forwarded-for'];
        if (forwardedFor) {
            clientIP = Array.isArray(forwardedFor)
                ? forwardedFor[0].trim()
                : forwardedFor.split(',')[0].trim();
        }

        // Validate IP (optional)
        if (!clientIP || clientIP === 'Unknown') {
            return res.status(400).json({ success: false, message: 'Unable to determine client IP' });
        }
        console.log('my ip address is : ', clientIP)

        const employeeData = await employeeRepo.findEmployeeById(Number(data.employee_id))
        const plainApp = employeeData?.get({ plain: true });

        const getConfig = await attendance_configService.findByComId(Number(plainApp?.company_id));
        const PlainConfig = getConfig?.get({ plain: true });
        if (!PlainConfig) {
            return res.status(404).json(ApiResponse.error('ບໍ່ພົບຂໍ້ມູນການຕັ້ງຄ່າ attendance'));
        }

        const ms = clockOutForCalc.getTime() - clockInLaos.getTime();
        const hours = Math.max(0, Math.round((ms / 36e5) * 100) / 100); // 2 ตำแหน่ง
        console.log('total worked hours is: ', hours);


        const workEnd = '17:00';
        const [endH, endM] = workEnd.split(':').map((v: string) => Number(v) || 0);

        const endOfToday = new Date(Date.UTC(
            nowClockOut.getUTCFullYear(),
            nowClockOut.getUTCMonth(),
            nowClockOut.getUTCDate(),
            endH,
            endM,
            0,
            0
        ));
        console.log('endOfToday time is: ', endOfToday);
        // const startTimeToday = new Date(startOfToday);
        // startTimeToday.setHours(startH, startM, 0, 0);

        const earlyDiffMs = endOfToday.getTime() - clockOutForCalc.getTime();
        const earlyDiffMin = Math.round(earlyDiffMs / 60000);
        const early_departure_minutes = earlyDiffMin > 0 ? earlyDiffMin : 0;


        const option: Partial<IAttendanceRecord> = {
            employee_id: Number(data.employee_id),
            date: new Date().toISOString().slice(0, 10),
            clock_in: clockIn,
            clock_out: clockOut,
            total_worked_hours: hours,
            status: 'Present',
            updated_at: new Date(),
            notes: 'Clock-Out successful',
            early_departure_minutes
        }
        let isValidClockIn = false;
        let distanceInMeters = 0;

        if (!isPrivateIP(clientIP) && clientIP === PlainConfig.con_ip_address) {
            isValidClockIn = true;
            option.notes = 'Clock-in via matching IP';
        } else if (isPrivateIP(clientIP)) {
            isValidClockIn = true;
            option.notes = 'Clock-in via Private IP';
        }
        else {
            if (!PlainConfig?.con_office_latitude || !PlainConfig?.con_office_longitude || !data.latitude || !data.longitude) {
                return res.status(400).json(ApiResponse.error('Missing required location data'));
            }
            const officeLocation = {
                latitude: Number(PlainConfig?.con_office_latitude),
                longitude: Number(PlainConfig?.con_office_longitude)
            };

            const userLocation = {
                latitude: Number(data.latitude),
                longitude: Number(data.longitude)  // Fixed: longtitude -> longitude
            };
            if (isNaN(officeLocation.latitude) || isNaN(officeLocation.longitude) || isNaN(userLocation.latitude) || isNaN(userLocation.longitude)) {
                return res.status(400).json(ApiResponse.error('Invalid location coordinates'));
            }
            const allowedRadiusMeters = 50;
            distanceInMeters = geolib.getDistance(
                officeLocation,
                userLocation
            );

            if (distanceInMeters <= allowedRadiusMeters) {
                isValidClockIn = true;
                option.notes = `Clock-in via location (distance: ${distanceInMeters.toFixed(2)} meters)`;
            }
        }

        if (isValidClockIn) {
            const attendanceRecord = await attendanceRecordRepo.updateRecord(Number(plain.record_id), option);
            return res.status(201).json(ApiResponse.success(`ເຊັກເອົ້າສຳເລັດ! (ໄລຍະຫ່າງ: ${distanceInMeters.toFixed(2)} ແມັດ)`, {
                attendanceRecord,
                distance: distanceInMeters.toFixed(2)
            }))
        } else {
            return res.status(400).json(ApiResponse.error(`ເຊັກເອົ້າບໍ່ສຳເລັດ! ເຈົ້າຢູ່ຫ່າງຈາກສຳນັກງານ ${distanceInMeters.toFixed(2)} ແມັດ`, {
                distance: distanceInMeters.toFixed(2)
            }))
        }
    })



    public getAttendanceRecordBySearchRangeDate = catchAsync(async (req: Request, res: Response) => {
        console.log('=== ENDPOINT HIT ===');
        console.log('Full URL:', req.originalUrl);
        console.log('Query params:', req.query);
        console.log('Method:', req.method);

        try {
            const { startDate, endDate } = req.query;

            // Log the types
            console.log('startDate type:', typeof startDate, 'value:', startDate);
            console.log('endDate type:', typeof endDate, 'value:', endDate);

            let finalStartDate: string;
            let finalEndDate: string;

            // If both dates are provided, validate them
            if (startDate && endDate) {
                // Type check
                if (typeof startDate !== 'string' || typeof endDate !== 'string') {
                    logger.warn('Invalid date parameter types:', { startDate, endDate });
                    return res.status(400).json(ApiResponse.error('startDate and endDate must be strings'));
                }

                const start = new Date(startDate);
                const end = new Date(endDate);

                if (!isValidDate(start) || !isValidDate(end)) {
                    logger.warn('Invalid date format in query parameters:', { startDate, endDate });
                    return res.status(400).json(ApiResponse.error('Invalid date format for startDate or endDate'));
                }

                if (start > end) {
                    logger.warn('startDate is after endDate:', { startDate, endDate });
                    return res.status(400).json(ApiResponse.error('startDate must be before or equal to endDate'));
                }

                finalStartDate = startDate;
                finalEndDate = endDate;
                logger.info(`Searching attendance records from ${startDate} to ${endDate}`);
            } else {
                // If dates are not provided, use today's date
                const today = new Date().toISOString().split('T')[0];
                finalStartDate = today;
                finalEndDate = today;
                logger.info(`No dates provided, searching for today: ${today}`);
            }

            const attendance_records = await attendanceRecordRepo.findRecordsByEmployeeAndDateRange(
                finalStartDate,
                finalEndDate
            );

            res.status(200).json(ApiResponse.success('Attendance records retrieved successfully', attendance_records));
        } catch (error) {
            logger.error('Error in findRecordBySearchRangeDate controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving attendance records'));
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
            errors.push('Company IDmust be a positive number');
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

export default new AttendanceRecordController