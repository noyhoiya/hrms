import { IAttendanceRecord } from "../interfaces/attendance_record";
import { db } from "../models/init-models";
import { logger } from "../utils/logger";
import { Op, Sequelize, QueryTypes, where } from 'sequelize';


export class AttendanceRecordRepository {
    async createRecord(attendanceData: IAttendanceRecord) {
        try {
            if (!attendanceData.date || attendanceData.date === "") {
                throw new Error('Attendance Date is required')
            }
            const formattedData: any = {
                employee_id: attendanceData.employee_id ?? null,
                date: attendanceData.date,
                clock_in: attendanceData.clock_in ?? null,
                status: 'Present',
                notes: attendanceData.notes,
                late_minutes: attendanceData.late_minutes ?? null,
                // early_departure_minutes: attendanceData.early_departure_minutes ?? null,

            }
            const newAttendance = await db.attendance_record.create(formattedData);
            logger.info(`Attendance record created: ${JSON.stringify(newAttendance)}`);
            return newAttendance;
        } catch (error) {
            logger.error(`Error creating department: `, error);
            throw error;
        }
    }
    async findRecordById(recordId: number) {
        return await db.attendance_record.findByPk(recordId);
    }

    async findRecordByEmployeeAndDate(id: number, searchDate: string) {
        try {
            const response = await db.attendance_record.findOne({
                where: { employee_id: Number(id), date: searchDate }
            })
            return response;
        } catch (error) {
            logger.error(`Error finding attendance record : ${error}`);
            throw error;
        }
    }

    async findRecordByEmployee(id: number) {
        try {
            const response = await db.attendance_record.findAll({
                where: { employee_id: Number(id) }
            })
            return response;
        } catch (error) {
            logger.error(`Error finding attendance record : ${error}`);
            throw error;
        }
    }
    async findAllRecord(searchText?: string,
        limit?: number,
        page?: number,
        year?: number,
        companyId?: number,
        getAllData?: boolean) {
        const parsedLimit = getAllData ? undefined : parseInt(String(limit), 10) || 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit!;

        const whereOptions: any = {}
        try {
            this.buildSearchConditions(whereOptions, searchText)

            if (companyId && companyId > 0) {
                whereOptions.companyId = companyId;
            }

            if (year && this.isValidYear(year)) {
                whereOptions.created_at = {
                    [Op.and]: [
                        Sequelize.where(
                            Sequelize.fn('YEAR', Sequelize.col('attendance_record.created_at')),
                            year
                        )
                    ]
                }
            }

            const queryOptions: any = {
                where: whereOptions,
                include: [
                    // {
                    //     model: db.company,
                    //     as: 'company',
                    //     attributes: ['company_id', 'company_name'],
                    //     required: false
                    // }
                ],
                order: [['created_at', 'DESC']],
                attributes: {
                    exclude: ['updated_at']
                }
            }

            if (!getAllData && parsedLimit) {
                queryOptions.limit = parsedLimit;
                queryOptions.offset = offset;
            }
            const response = await db.attendance_record.findAndCountAll(queryOptions);

            // คำนวณข้อมูล pagination
            const totalPages = getAllData ? null : Math.ceil(response.count / parsedLimit!);

            return {
                data: response.rows,
                total: response.count,
                currentPage: getAllData ? null : parsedPage,
                totalPages: totalPages,
                hasNextPage: getAllData ? false : (parsedLimit ? parsedPage * parsedLimit < response.count : false),
                hasPreviousPage: getAllData ? false : parsedPage > 1
            };
        } catch (error) {
            logger.error(`Error finding attendance record : ${error}`);
            throw error;
        }
    }
    // แยกฟังก์ชันสร้าง where conditions ออกมา
    // ฟังก์ชันสร้าง search conditions
    private buildSearchConditions(whereOptions: any, searchText?: string): void {
        if (!searchText?.trim()) return;

        const trimmedSearchText = searchText.trim();

        whereOptions[Op.or] = [
            { department_name: { [Op.iLike]: `%${trimmedSearchText}%` } },
            { location: { [Op.iLike]: `%${trimmedSearchText}%` } },
            { description: { [Op.iLike]: `%${trimmedSearchText}%` } }
        ];

        // ตรวจสอบรูปแบบวันที่ DD/MM/YYYY
        const dateMatch = trimmedSearchText.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        if (dateMatch) {
            const [, day, month, yearStr] = dateMatch;
            const formattedDate = this.formatSearchDate(day, month, yearStr);

            if (formattedDate) {
                whereOptions[Op.or].push(
                    Sequelize.where(
                        Sequelize.fn('DATE', Sequelize.col('department.created_at')),
                        '=',
                        formattedDate
                    )
                );
            }
        }
    }

    // ฟังก์ชันจัดรูปแบบวันที่
    private formatSearchDate(day: string, month: string, year: string): string | null {
        const dayNum = parseInt(day);
        const monthNum = parseInt(month);
        const yearNum = parseInt(year);

        // ตรวจสอบความถูกต้องของวันที่
        const date = new Date(yearNum, monthNum - 1, dayNum);
        const isValidDate = date.getFullYear() === yearNum &&
            date.getMonth() === monthNum - 1 &&
            date.getDate() === dayNum;

        if (!isValidDate) {
            logger.warn(`Invalid date format in search: ${day}/${month}/${year}`);
            return null;
        }

        return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
    }

    // ฟังก์ชันตรวจสอบปี
    private isValidYear(year: number): boolean {
        const currentYear = new Date().getFullYear();
        return year >= 1900 && year <= currentYear + 10;
    }

    async findRecordsByEmployeeAndDateRange(startDate?: string, endDate?: string) {
        try {

            // let CURRENT_DATE = new Date().toISOString().split('T')[0];
            let selectQuery = `
            SELECT 
                ar.*,
                e.first_name,
                e.last_name,
                e.employee_code,
                DATE_FORMAT(ar.date, '%Y-%m-%d') AS formatted_date
            FROM attendance_record ar
            LEFT JOIN employee e ON ar.employee_id = e.employee_id
            WHERE 1=1
        `;
            const queryParams: any[] = [];
            if (startDate && endDate) {
                selectQuery += ` AND ar.date BETWEEN ? AND ?`;
                queryParams.push(startDate, endDate);
            } else {
                const today = new Date().toISOString().split('T')[0];
                selectQuery += ` AND DATE(ar.date) = ?`;
                queryParams.push(today);
            }

            selectQuery += ` AND ar.is_deleted = 0 ORDER BY ar.date DESC`;

            const results = await db.sequelize.query(selectQuery, {
                replacements: queryParams,
                type: QueryTypes.SELECT,
                raw: true
            });

            logger.info(`Found ${results.length} attendance records for date range ${startDate} to ${endDate}`);
            return results;
        } catch (error) {
            logger.error(`Error finding attendance records : ${error}`);
            throw error;
        }
    }

    async updateRecord(recordId: number, attendanceData: IAttendanceRecord) {
        const response = await this.findRecordById(recordId);
        if (!response) {
            logger.error(`Record With ID ${recordId} not found`);
        }

        const formattedData: any = {
            employee_id: attendanceData.employee_id ?? null,
            date: attendanceData.date,
            clock_in: attendanceData.clock_in ?? null,
            clock_out: attendanceData.clock_out ?? null,
            status: attendanceData.status,
            total_worked_hours: attendanceData.total_worked_hours ?? 0,
            // late_minutes: attendanceData.late_minutes,
            early_departure_minutes: attendanceData.early_departure_minutes ?? null,
            overtime_hours: attendanceData.overtime_hours,
            note: attendanceData.notes,
            approved_by: attendanceData.approved_by ?? null,
            approved_at: attendanceData.approved_at ?? null,
            updated_at: new Date(),
        }
        return await db.attendance_record.update(formattedData, {
            where: { record_id: recordId }
        })
    }
    async deleteRecord(recordId: number) {
        const response = await this.findRecordById(recordId)
        if (!response) {
            logger.error(`Record With ID ${recordId} not found`);
        }

        return await db.attendance_record.update(
            {
                is_deleted: 1,
                updated_at: new Date()
            },
            {
                where: {
                    record_id: recordId
                }
            }
        )
    }
}

export const attendanceRecordRepo = new AttendanceRecordRepository();