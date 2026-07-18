"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const init_models_1 = require("../models/init-models");
const logger_1 = require("../utils/logger");
const sequelize_1 = require("sequelize");
const sendmail_service_1 = __importDefault(require("../services/sendmail.service"));
const notifications_service_1 = require("../services/notifications.service");
class LeaveApplicationApproverRepository {
    async create(data) {
        try {
            if (Array.isArray(data)) {
                const newLeaveAppApprovers = await init_models_1.db.leave_application_approver.bulkCreate(data);
                logger_1.logger.info(`Multiple Leave Application Approvers created: ${newLeaveAppApprovers.length} records`);
                return newLeaveAppApprovers;
            }
            else {
                const newLeaveAppApprover = await init_models_1.db.leave_application_approver.create(data);
                logger_1.logger.info(`Leave Application Approver created: ${JSON.stringify(newLeaveAppApprover)}`);
                return newLeaveAppApprover;
            }
        }
        catch (error) {
            logger_1.logger.error(`Error creating leave Application Approver`, error);
            throw error;
        }
    }
    async notifyApprover(appId, approverEmail, applicantName, reason) {
        return await (0, sendmail_service_1.default)(approverEmail, 'New Leave Request needs your approval', `<p>Please approve leave application #${appId}</p>
     <p>Applicant: <b>${applicantName}</b></p>
     <p>Reason: ${reason}</p>`);
    }
    // แจ้งผู้ยื่นเมื่อ “อนุมัติทั้งหมดแล้ว”
    async notifyApplicantApproved(toEmail, applicantName, reason, start, end) {
        return await (0, sendmail_service_1.default)(toEmail, 'Your leave request has been approved', `<p>Dear ${applicantName}, <br> your leave request has been <b>Approved</b>.</p>
            <p>Reason: <b>${reason}</b> </p>
            <p>Duration: <b>${start ?? ''} - ${end ?? ''} </b></p>
            <hr style="margin:24px 0;">
            <p style="text-align:center">Thank you for using our service.</p>`);
    }
    // แจ้งผู้ยื่นเมื่อ “ถูกปฏิเสธ”
    async notifyApplicantRejected(toEmail, applicantName, reason, rejectionReason) {
        return await (0, sendmail_service_1.default)(toEmail, 'Your leave request has been rejected', `<p>Dear ${applicantName}, your leave request has been <b>Rejected</b>.</p>
     <p>Reason you submitted: ${reason}</p>
     <p>Rejection reason: ${rejectionReason}</p>`);
    }
    // เพิ่ม method สำหรับการสร้างผู้อนุมัติจากใบลา
    async createFromLeaveApplication(application_id) {
        try {
            const leaveApplication = await init_models_1.db.leave_application.findByPk(application_id);
            if (!leaveApplication)
                throw new Error('Leave application not found');
            logger_1.logger.info(`leaveApplication data: ${JSON.stringify(leaveApplication)}`);
            // ดึง employee แยกต่างหาก
            const plainApp = leaveApplication.get({ plain: true });
            // ตรวจสอบและแปลงค่าให้ปลอดภัย
            const employeeId = plainApp.employee_id;
            const employee = await init_models_1.db.employee.findOne({
                where: { employee_id: employeeId }
            });
            if (!employee) {
                logger_1.logger.error(`Employee with ID ${employeeId} not found using findOne`);
            }
            else {
                logger_1.logger.info(`Employee found with findOne: ${JSON.stringify(employee.get({ plain: true }))}`);
            }
            const plainEmp = employee ? employee.get({ plain: true }) : null;
            if (!plainEmp) {
                throw new Error(`Employee with ID ${employeeId} not found`);
            }
            const depId = plainEmp.department_id;
            const typeId = plainApp.leave_type_id;
            // Add debug logging
            logger_1.logger.info(`Looking for approvers - Department ID: ${depId}, Leave Type ID: ${typeId}`);
            logger_1.logger.info(`Employee data: ${JSON.stringify(employee)}`);
            // const clauses: string[] = [];
            // const params: any[] = [];
            // if (depId === null) {
            //     clauses.push('department_id IS NULL');
            // } else {
            //     clauses.push('(department_id = ? OR department_id IS NULL)');
            //     params.push(depId);
            // }
            // if (typeId === null) {
            //     clauses.push('leave_type_id IS NULL');
            // } else {
            //     clauses.push('(leave_type_id = ? OR leave_type_id IS NULL)');
            //     params.push(typeId);
            // }
            // const sql = `
            //                 SELECT *
            //                 FROM leave_approver
            //                 WHERE (${clauses.join(' AND ')})
            //                     OR approver_order IN (?, ?)
            //                 ORDER BY approver_order ASC
            //                 `;
            // // Log the final query
            // logger.info(`Executing SQL: ${sql}`);
            // logger.info(`With parameters: ${JSON.stringify(params)}`);
            // const approvers: any[] = await db.sequelize.query(sql, {
            //     replacements: [...params, 2, 3],
            //     type: QueryTypes.SELECT,
            // });
            const sql = `
                SELECT * FROM leave_approver
                WHERE 
                    ( approver_order = 1 AND department_id = :depId )
                     OR (approver_order > 1)
                     ORDER BY approver_order ASC;`;
            logger_1.logger.info(`[createFromLeaveApplication] Executing SQL for approvers`);
            logger_1.logger.info(`[createFromLeaveApplication] Parameters: depId=${depId}`);
            const approvers = await init_models_1.db.sequelize.query(sql, {
                replacements: { depId },
                type: sequelize_1.QueryTypes.SELECT,
            });
            logger_1.logger.info(`Found ${approvers.length} approvers: ${JSON.stringify(approvers)}`);
            if (!approvers.length) {
                throw new Error('No approvers found for this department and leave type');
            }
            const approverData = approvers.map((ap, idx) => ({
                application_id,
                approver_id: ap.approver_id,
                approver_order: ap.approver_order ?? idx + 1, // << ใช้ property ตรง ๆ
                status: 'Pending',
            }));
            const newApprovers = await init_models_1.db.leave_application_approver.bulkCreate(approverData);
            logger_1.logger.info(`Created ${newApprovers.length} approvers for application ${application_id}`);
            const first = approvers.find(a => Number(a.approver_order ?? 0) === 1) ?? approvers[0];
            logger_1.logger.info(`[createFromLeaveApplication] first approver row: ${JSON.stringify(first)}`);
            if (!first) {
                logger_1.logger.warn(`[createFromLeaveApplication] no first approver row; skip notify`);
            }
            else {
                // ย้ำว่ามี employee_id จริงไหม
                logger_1.logger.info(`[createFromLeaveApplication] first.employee_id = ${first.employee_id}`);
                const approverEmp = await init_models_1.db.employee.findOne({
                    where: { employee_id: first.employee_id },
                    attributes: ['email', 'first_name', 'last_name'],
                    raw: true, // << แนะนำใส่ raw เพื่อให้ได้ plain object
                });
                logger_1.logger.info(`[createFromLeaveApplication] approverEmp: ${JSON.stringify(approverEmp)}`);
                if (approverEmp?.email) {
                    const applicantName = `${plainEmp.first_name ?? ''} ${plainEmp.last_name ?? ''}`.trim();
                    const reason = plainApp.reason ?? '';
                    logger_1.logger.info(`[createFromLeaveApplication] will notify to ${approverEmp.email}, applicant=${applicantName}, reason=${reason}`);
                    const info = await this.notifyApprover(application_id, approverEmp.email, applicantName, reason);
                    const notification = await notifications_service_1.NotifyService.create({
                        recipient_id: first.employee_id,
                        type: 'Leave Approval Request',
                        message: `You have a new leave request to approve from ${applicantName}.`,
                        data: { approver: first },
                        is_read: 0,
                        created_at: new Date(),
                    });
                    logger_1.logger.info(`[createFromLeaveApplication] notify result: ${JSON.stringify(info)}`);
                    logger_1.logger.info(`[createFromLeaveApplication] notified approver ${JSON.stringify(notification)}`);
                }
                else {
                    logger_1.logger.warn(`[createFromLeaveApplication] approverEmp has no email; skip notify`);
                }
            }
            return newApprovers;
        }
        catch (error) {
            logger_1.logger.error(`Error creating approvers from leave application: ${application_id}`, error);
            throw error;
        }
    }
    async updateStatusAndNotifyNext(application_id, approver_id, status, rejection_reason) {
        const transaction = await init_models_1.db.sequelize.transaction();
        // เก็บงานส่งเมลไว้ทำ “หลัง commit”
        const postCommitJobs = [];
        try {
            const listApprovers = await init_models_1.db.leave_application_approver.findAll({
                where: { application_id },
                order: [['approver_order', 'ASC']],
                transaction,
                raw: true,
            });
            logger_1.logger.info(`List of approvers for application ${application_id}: ${JSON.stringify(listApprovers)}`);
            const currentApproverInList = listApprovers.find(laa => laa.approver_id === approver_id);
            if (!currentApproverInList) {
                throw new Error(`Approver with ID ${approver_id} not found for application ${application_id}`);
            }
            const currentOrder = currentApproverInList.approver_order;
            if (currentOrder > 1) {
                const previousApprover = listApprovers.filter(a => a.approver_order < currentOrder);
                const allPreviousApproved = previousApprover.every(a => a.status === 'Approved');
                if (!allPreviousApproved) {
                    const pendingOrders = previousApprover
                        .filter(a => a.status !== 'Approved')
                        .map(a => `#${a.approver_order}`)
                        .join(', ');
                    throw new Error(`ບໍ່ສາມາດອະນຸມັດໄດ້. ລໍຖ້າການອະນຸມັດ ຈາກຜູ້ອະນຸມັດທີ: ${pendingOrders}`);
                }
            }
            const [affectedRows] = await init_models_1.db.leave_application_approver.update({
                status: status,
                action_at: new Date(),
                rejection_reason: rejection_reason
            }, {
                where: {
                    application_id, approver_id
                }, transaction
            });
            if (affectedRows === 0) {
                throw new Error('Approver not found or already processed');
            }
            // 2) ดึงข้อมูลใบลา และผู้ยื่น (ไว้ใช้ในอีเมล)
            const app = await init_models_1.db.leave_application.findByPk(application_id, { transaction });
            if (!app)
                throw new Error('Leave application not found');
            const plainApp = app.get({ plain: true });
            // ผู้ยื่นคำขอ (ไว้แจ้งเมื่อสุดท้าย/ถูกปฏิเสธ)
            const applicant = await init_models_1.db.employee.findOne({
                where: { employee_id: plainApp.employee_id },
                attributes: ['email', 'first_name', 'last_name'],
                transaction,
                raw: true,
            });
            let result = { updated: true };
            if (status === 'Rejected') {
                await init_models_1.db.leave_application.update({
                    status: 'Rejected'
                }, {
                    where: { application_id }, transaction
                });
                result.finalStatus = 'Rejected';
                // await db.leave_application_approver.update({
                //     status: 'Rejected',
                //     action_at: new Date(),
                //     rejection_reason: rejection_reason
                // }, {
                //     where: { application_id, approver_id },
                //     transaction
                // });
                if (applicant?.email) {
                    // ส่งแจ้งผู้ยื่นว่า “ถูกปฏิเสธ”
                    postCommitJobs.push(async () => this.notifyApplicantRejected(applicant.email ?? '', `${applicant.first_name ?? ''} ${applicant.last_name ?? ''}`.trim(), plainApp.reason ?? '', rejection_reason ?? ''));
                }
            }
            else {
                const currentApprover = await init_models_1.db.leave_application_approver.findOne({
                    where: { application_id, approver_id },
                    attributes: ['approver_order'],
                    transaction, raw: true,
                });
                const currentOrder = Number(currentApprover?.approver_order ?? 0);
                const nextApprover = await init_models_1.db.leave_application_approver.findOne({
                    where: {
                        application_id,
                        approver_order: currentOrder + 1,
                        status: 'Pending'
                    },
                    transaction, raw: true,
                });
                if (nextApprover) {
                    const nextApproverMap = await init_models_1.db.leave_approver.findByPk(nextApprover.approver_id, { transaction, raw: true });
                    const nextApproverEmp = nextApproverMap ? await init_models_1.db.employee.findOne({
                        where: { employee_id: nextApproverMap.employee_id },
                        attributes: ['email', 'first_name', 'last_name'],
                        transaction,
                        raw: true,
                    }) : null;
                    if (nextApproverEmp?.email && applicant) {
                        const applicantName = applicant ? `${applicant.first_name ?? ''} ${applicant.last_name ?? ''}`.trim() : 'Unknown';
                        const reason = plainApp.reason ?? '';
                        // ส่งแจ้งผู้อนุมัติคนถัดไป
                        postCommitJobs.push(async () => {
                            if (!nextApproverMap)
                                return;
                            const info = await this.notifyApprover(application_id, nextApproverEmp.email ?? '', applicantName, reason);
                            const nextNotification = await notifications_service_1.NotifyService.create({
                                recipient_id: nextApproverMap.employee_id,
                                type: 'Leave Approval Request',
                                message: `You have a new leave request to approve from ${applicantName}.`,
                                data: { approver: nextApprover },
                                is_read: 0,
                                created_at: new Date(),
                            });
                            logger_1.logger.info(`[updateStatusAndNotifyNext] notify result: ${JSON.stringify(info)}`);
                            logger_1.logger.info(`[updateStatusAndNotifyNext] notified next approver ${JSON.stringify(nextNotification)}`);
                        });
                    }
                    result.nextApprover = nextApprover;
                }
                else {
                    await init_models_1.db.leave_application.update({ status: 'Approved' }, { where: { application_id }, transaction });
                    result.finalStatus = 'Approved';
                    if (applicant?.email) {
                        // ส่งแจ้งผู้ยื่นว่า “อนุมัติทั้งหมดแล้ว”
                        postCommitJobs.push(async () => this.notifyApplicantApproved(applicant.email ?? '', `${applicant.first_name ?? ''} ${applicant.last_name ?? ''}`.trim(), plainApp.reason ?? '', plainApp.start_date, plainApp.end_date));
                    }
                }
            }
            await transaction.commit();
            // 6) ค่อยส่งเมล “หลัง commit”
            for (const job of postCommitJobs) {
                try {
                    await job();
                }
                catch (e) {
                    logger_1.logger.error('[notify] post-commit job failed', e);
                }
            }
            return result;
        }
        catch (error) {
            await transaction.rollback();
            logger_1.logger.error(`Error updating status for approver ${approver_id} on application ${application_id}`, error);
            // 🔥 throw error ต่อไปยัง Controller
            throw error;
        }
    }
    async findAll(searchText, limit, page, year, employeeId, companyId, getAllData) {
        const parsedLimit = limit && limit > 0 ? Math.min(limit, 100) : 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit;
        let whereConditions = [];
        let queryParams = [];
        let paramIndex = 1;
        // Base Query
        let selectQuery = `
            SELECT 
                laa.*,
                la.application_id as app_id,
                la.employee_id,
                e.first_name,
                e.last_name,
                lt.leave_type_id,
                lt.leave_type_name,
                lap.approver_id as leave_approver_id
                FROM leave_application_approver laa
                LEFT JOIN leave_application la ON laa.application_id = la.application_id
                LEFT JOIN employee e ON la.employee_id = e.employee_id
                LEFT JOIN leave_type lt ON la.leave_type_id = lt.leave_type_id
                LEFT JOIN leave_approver lap ON laa.approver_id = lap.approver_id
                `;
        // Search Text CommandListOptions
        if (searchText && searchText.trim()) {
            const trimmedSearchText = searchText.trim();
            const searchConditions = [];
            // Text Search in approver_order, status, rejection_reason
            searchConditions.push(`laa.approver_order LIKE ?`);
            queryParams.push(`%${trimmedSearchText}%`);
            searchConditions.push(`laa.status LIKE ?`);
            queryParams.push(`%${trimmedSearchText}%`);
            searchConditions.push(`laa.rejection_reason LIKE ?`);
            queryParams.push(`%${trimmedSearchText}%`);
            // Date Search
            const dateRegex = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
            const dateMatch = trimmedSearchText.match(dateRegex);
            if (dateMatch) {
                const [, day, month, year] = dateMatch;
                const dayNum = parseInt(day, 10);
                const monthNum = parseInt(month, 10);
                const yearNum = parseInt(year, 10);
                if (dayNum >= 1 && dayNum <= 31 &&
                    monthNum >= 1 && monthNum <= 12 &&
                    yearNum >= 1900 && yearNum <= new Date().getFullYear() + 10) {
                    const formattedDate = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
                    searchConditions.push(`DATE(laa.created_at) = ?`);
                    queryParams.push(formattedDate);
                }
            }
            if (searchConditions.length > 0) {
                whereConditions.push(`(${searchConditions.join('  OR ')})`);
            }
        }
        // Company Filter
        if (companyId && companyId > 0) {
            whereConditions.push(`la.company_id = ?`);
            queryParams.push(companyId);
        }
        // Employee Filter
        if (employeeId && employeeId > 0) {
            whereConditions.push(`la.employee_id = ?`);
            queryParams.push(employeeId);
        }
        // Add WHERE clause if conditions exist 
        if (whereConditions.length > 0) {
            selectQuery += ` WHERE ${whereConditions.join(' AND ')}`;
        }
        // Add ORDER BY
        selectQuery += ` ORDER BY laa.created_at DESC`;
        let countQuery = `
        SELECT COUNT(DISTINCT laa.id) as total
        FROM leave_application_approver laa
        LEFT JOIN leave_application la ON laa.application_id = la.application_id
        LEFT JOIN employee e ON la.employee_id = e.employee_id
        LEFT JOIN leave_type lt ON la.leave_type_id = lt.leave_type_id
        LEFT JOIN leave_approver lap ON laa.approver_id = lap.approver_id
        `;
        if (whereConditions.length > 0) {
            countQuery += ` WHERE ${whereConditions.join(' AND ')}`;
        }
        try {
            const countResult = await init_models_1.db.sequelize.query(countQuery, {
                replacements: queryParams,
                type: sequelize_1.QueryTypes.SELECT
            });
            const totalCount = countResult[0].total;
            // Add pagination to main query
            if (!getAllData) {
                selectQuery += `    LIMIT ? OFFSET ?`;
                queryParams.push(parsedLimit, offset);
            }
            console.log('SQL Query:', selectQuery);
            console.log('Query Params:', queryParams);
            // Execute main Query
            const results = await init_models_1.db.sequelize.query(selectQuery, {
                replacements: queryParams,
                type: sequelize_1.QueryTypes.SELECT
            });
            return {
                data: results,
                total: totalCount,
                currentPage: getAllData ? null : parsedPage,
                totalPages: getAllData ? null : Math.ceil(totalCount / parsedLimit),
                hasNextPage: getAllData ? false : parsedPage * parsedLimit < totalCount,
                hasPreviousPage: getAllData ? false : parsedPage > 1
            };
        }
        catch (error) {
            logger_1.logger.error(`Error finding leave_application_approver: ${error}`);
            throw error;
        }
    }
    async findById(id) {
        return await init_models_1.db.leave_application_approver.findByPk(id);
    }
    async findByApplicationId(application_id, approver_id) {
        return await init_models_1.db.leave_application_approver.findOne({
            where: { application_id, approver_id },
            order: [['approver_order', 'ASC']]
        });
    }
    async update(id, data) {
        const leave_application_approve = await this.findById(id);
        if (!leave_application_approve) {
            logger_1.logger.error(`Leave Application approver with ID ${id} not found`);
            return null;
        }
        const update_Leave_Application_approver = await leave_application_approve.update(data, {
            where: { id: id },
            returning: true
        });
        logger_1.logger.info(`Leave Application approver updated: ${JSON.stringify(update_Leave_Application_approver)}`);
        return update_Leave_Application_approver;
    }
}
exports.default = new LeaveApplicationApproverRepository();
//# sourceMappingURL=leave_application_approver.repo.js.map