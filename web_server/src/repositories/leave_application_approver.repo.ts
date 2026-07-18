import { leave_approver } from './../models/leave_approver';
import { leave_application_approver, leave_application_approverCreationAttributes } from '../models/leave_application_approver';
import { db } from '../models/init-models';
import { logger } from '../utils/logger';
import { Op, Sequelize, QueryTypes, where } from 'sequelize';
import { application } from 'express';
import sendLeaveEmail from '../services/sendmail.service';
import { NotifyService } from '../services/notifications.service';

class LeaveApplicationApproverRepository {
    async create(data: leave_application_approverCreationAttributes | leave_application_approverCreationAttributes[]): Promise<leave_application_approver | leave_application_approver[]> {
        try {
            if (Array.isArray(data)) {
                const newLeaveAppApprovers = await db.leave_application_approver.bulkCreate(data);
                logger.info(`Multiple Leave Application Approvers created: ${newLeaveAppApprovers.length} records`);
                return newLeaveAppApprovers;
            } else {
                const newLeaveAppApprover = await db.leave_application_approver.create(data);
                logger.info(`Leave Application Approver created: ${JSON.stringify(newLeaveAppApprover)}`);

                return newLeaveAppApprover;
            }

        } catch (error) {
            logger.error(`Error creating leave Application Approver`, error);
            throw error;
        }
    }
    async notifyApprover(appId: number, approverEmail: string, applicantName: string, reason: string) {
        return await sendLeaveEmail(
            approverEmail,
            'New Leave Request needs your approval',
            `<p>Please approve leave application #${appId}</p>
     <p>Applicant: <b>${applicantName}</b></p>
     <p>Reason: ${reason}</p>`
        );
    }
    // แจ้งผู้ยื่นเมื่อ “อนุมัติทั้งหมดแล้ว”
    async notifyApplicantApproved(toEmail: string, applicantName: string, reason: string, start?: string, end?: string) {
        return await sendLeaveEmail(
            toEmail,
            'Your leave request has been approved',
            `<p>Dear ${applicantName}, <br> your leave request has been <b>Approved</b>.</p>
            <p>Reason: <b>${reason}</b> </p>
            <p>Duration: <b>${start ?? ''} - ${end ?? ''} </b></p>
            <hr style="margin:24px 0;">
            <p style="text-align:center">Thank you for using our service.</p>`
        );
    }

    // แจ้งผู้ยื่นเมื่อ “ถูกปฏิเสธ”
    async notifyApplicantRejected(toEmail: string, applicantName: string, reason: string, rejectionReason: string) {
        return await sendLeaveEmail(
            toEmail,
            'Your leave request has been rejected',
            `<p>Dear ${applicantName}, your leave request has been <b>Rejected</b>.</p>
     <p>Reason you submitted: ${reason}</p>
     <p>Rejection reason: ${rejectionReason}</p>`
        );
    }
    // เพิ่ม method สำหรับการสร้างผู้อนุมัติจากใบลา
    async createFromLeaveApplication(application_id: number): Promise<leave_application_approver[]> {
        try {
            const leaveApplication = await db.leave_application.findByPk(application_id);
            if (!leaveApplication) throw new Error('Leave application not found');
            logger.info(`leaveApplication data: ${JSON.stringify(leaveApplication)}`);
            // ดึง employee แยกต่างหาก
            const plainApp = leaveApplication.get({ plain: true });
            // ตรวจสอบและแปลงค่าให้ปลอดภัย
            const employeeId = plainApp.employee_id;
            const employee = await db.employee.findOne({
                where: { employee_id: employeeId }
            });
            if (!employee) {
                logger.error(`Employee with ID ${employeeId} not found using findOne`);
            } else {
                logger.info(`Employee found with findOne: ${JSON.stringify(employee.get({ plain: true }))}`);
            }
            const plainEmp = employee ? employee.get({ plain: true }) : null;
            if (!plainEmp) {
                throw new Error(`Employee with ID ${employeeId} not found`);
            }
            const depId = plainEmp.department_id;
            const typeId = plainApp.leave_type_id;

            // Add debug logging
            logger.info(`Looking for approvers - Department ID: ${depId}, Leave Type ID: ${typeId}`);
            logger.info(`Employee data: ${JSON.stringify(employee)}`);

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
            logger.info(`[createFromLeaveApplication] Executing SQL for approvers`);
            logger.info(`[createFromLeaveApplication] Parameters: depId=${depId}`);

            const approvers: any[] = await db.sequelize.query(sql, {
                replacements: { depId },
                type: QueryTypes.SELECT,
            });

            logger.info(`Found ${approvers.length} approvers: ${JSON.stringify(approvers)}`);

            if (!approvers.length) {
                throw new Error('No approvers found for this department and leave type');
            }

            const approverData: leave_application_approverCreationAttributes[] = approvers.map((ap, idx) => ({
                application_id,
                approver_id: ap.approver_id,
                approver_order: ap.approver_order ?? idx + 1, // << ใช้ property ตรง ๆ
                status: 'Pending',
            }));

            const newApprovers = await db.leave_application_approver.bulkCreate(approverData);
            logger.info(`Created ${newApprovers.length} approvers for application ${application_id}`);



            const first =
                approvers.find(a => Number(a.approver_order ?? 0) === 1) ?? approvers[0];

            logger.info(`[createFromLeaveApplication] first approver row: ${JSON.stringify(first)}`);

            if (!first) {
                logger.warn(`[createFromLeaveApplication] no first approver row; skip notify`);
            } else {
                // ย้ำว่ามี employee_id จริงไหม
                logger.info(`[createFromLeaveApplication] first.employee_id = ${first.employee_id}`);

                const approverEmp = await db.employee.findOne({
                    where: { employee_id: first.employee_id },
                    attributes: ['email', 'first_name', 'last_name'],
                    raw: true,   // << แนะนำใส่ raw เพื่อให้ได้ plain object
                });

                logger.info(`[createFromLeaveApplication] approverEmp: ${JSON.stringify(approverEmp)}`);

                if (approverEmp?.email) {
                    const applicantName = `${plainEmp.first_name ?? ''} ${plainEmp.last_name ?? ''}`.trim();
                    const reason = plainApp.reason ?? '';

                    logger.info(`[createFromLeaveApplication] will notify to ${approverEmp.email}, applicant=${applicantName}, reason=${reason}`);

                    const info = await this.notifyApprover(application_id, approverEmp.email, applicantName, reason);
                    const notification = await NotifyService.create({
                        recipient_id: first.employee_id,
                        type: 'Leave Approval Request',
                        message: `You have a new leave request to approve from ${applicantName}.`,
                        data: { approver: first },
                        is_read: 0,
                        created_at: new Date(),  
                    });

                    logger.info(`[createFromLeaveApplication] notify result: ${JSON.stringify(info)}`);
                    logger.info(`[createFromLeaveApplication] notified approver ${JSON.stringify(notification)}`);
                } else {
                    logger.warn(`[createFromLeaveApplication] approverEmp has no email; skip notify`);
                }
            }



            return newApprovers;
        } catch (error) {
            logger.error(`Error creating approvers from leave application: ${application_id}`, error);
            throw error;
        }
    }

    async updateStatusAndNotifyNext(application_id: number, approver_id: number, status: 'Approved' | 'Rejected', rejection_reason?: string): Promise<any> {
        const transaction = await db.sequelize.transaction();

        // เก็บงานส่งเมลไว้ทำ “หลัง commit”
        const postCommitJobs: Array<() => Promise<any>> = [];
        try {
            const listApprovers = await db.leave_application_approver.findAll({
                where: { application_id },
                order: [['approver_order', 'ASC']],
                transaction,
                raw: true,
            });
            logger.info(`List of approvers for application ${application_id}: ${JSON.stringify(listApprovers)}`);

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


            const [affectedRows] = await db.leave_application_approver.update(
                {
                    status: status,
                    action_at: new Date(),
                    rejection_reason: rejection_reason
                },
                {
                    where: {
                        application_id, approver_id
                    }, transaction

                }
            );

            if (affectedRows === 0) {
                throw new Error('Approver not found or already processed');
            }

            // 2) ดึงข้อมูลใบลา และผู้ยื่น (ไว้ใช้ในอีเมล)
            const app = await db.leave_application.findByPk(application_id, { transaction });
            if (!app) throw new Error('Leave application not found');
            const plainApp = app.get({ plain: true }) as {
                employee_id: number;
                reason?: string;
                start_date?: string;
                end_date?: string;
                leave_type_id?: number;
            };

            // ผู้ยื่นคำขอ (ไว้แจ้งเมื่อสุดท้าย/ถูกปฏิเสธ)
            const applicant = await db.employee.findOne({
                where: { employee_id: plainApp.employee_id },
                attributes: ['email', 'first_name', 'last_name'],
                transaction,
                raw: true,
            });

            let result: any = { updated: true };
            if (status === 'Rejected') {
                await db.leave_application.update(
                    {
                        status: 'Rejected'
                    },
                    {
                        where: { application_id }, transaction
                    }
                );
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
                    postCommitJobs.push(async () =>
                        this.notifyApplicantRejected(
                            applicant.email ?? '',
                            `${applicant.first_name ?? ''} ${applicant.last_name ?? ''}`.trim(),
                            plainApp.reason ?? '',
                            rejection_reason ?? ''
                        )
                    );
                }
            } else {
                const currentApprover = await db.leave_application_approver.findOne({
                    where: { application_id, approver_id },
                    attributes: ['approver_order'],
                    transaction, raw: true,
                });

                const currentOrder = Number(currentApprover?.approver_order ?? 0);
                const nextApprover = await db.leave_application_approver.findOne({
                    where: {
                        application_id,
                        approver_order: currentOrder + 1,
                        status: 'Pending'
                    },
                    transaction, raw: true,
                });

                if (nextApprover) {
                    const nextApproverMap = await db.leave_approver.findByPk(nextApprover.approver_id, { transaction, raw: true });

                    const nextApproverEmp = nextApproverMap ? await db.employee.findOne({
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
                        if (!nextApproverMap) return;
                        const info = await this.notifyApprover(application_id, nextApproverEmp.email ?? '', applicantName, reason);
                        const nextNotification = await NotifyService.create({
                            recipient_id: nextApproverMap.employee_id!,
                            type: 'Leave Approval Request',
                            message: `You have a new leave request to approve from ${applicantName}.`,
                            data: { approver: nextApprover },
                            is_read: 0,
                            created_at: new Date(),  
                        });
                        logger.info(`[updateStatusAndNotifyNext] notify result: ${JSON.stringify(info)}`);
                        logger.info(`[updateStatusAndNotifyNext] notified next approver ${JSON.stringify(nextNotification)}`);
                    });
                    
                    }
                    result.nextApprover = nextApprover;

                } else {
                    await db.leave_application.update(
                        { status: 'Approved' },
                        { where: { application_id }, transaction }
                    );
                    result.finalStatus = 'Approved';
                    if (applicant?.email) {
                        // ส่งแจ้งผู้ยื่นว่า “อนุมัติทั้งหมดแล้ว”
                        postCommitJobs.push(async () =>
                            this.notifyApplicantApproved(
                                applicant.email ?? '',
                                `${applicant.first_name ?? ''} ${applicant.last_name ?? ''}`.trim(),
                                plainApp.reason ?? '',
                                plainApp.start_date,
                                plainApp.end_date
                            )
                        );

                    }
                }
            }
            await transaction.commit();
            // 6) ค่อยส่งเมล “หลัง commit”
            for (const job of postCommitJobs) {
                try {
                    await job();
                } catch (e) {
                    logger.error('[notify] post-commit job failed', e);
                }
            }
            return result;
        } catch (error) {
            await transaction.rollback();
            logger.error(`Error updating status for approver ${approver_id} on application ${application_id}`, error);
            // 🔥 throw error ต่อไปยัง Controller
            throw error;
        }
    }

    async findAll(searchText?: string,
        limit?: number,
        page?: number,
        year?: number,
        employeeId?: number,
        companyId?: number,
        getAllData?: boolean) {
        const parsedLimit = limit && limit > 0 ? Math.min(limit, 100) : 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit!;

        let whereConditions: string[] = [];
        let queryParams: any[] = [];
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
            const searchConditions: string[] = [];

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
            const countResult = await db.sequelize.query(countQuery, {
                replacements: queryParams,
                type: QueryTypes.SELECT
            });
            const totalCount = (countResult[0] as any).total;

            // Add pagination to main query
            if (!getAllData) {
                selectQuery += `    LIMIT ? OFFSET ?`;
                queryParams.push(parsedLimit, offset);
            }

            console.log('SQL Query:', selectQuery);
            console.log('Query Params:', queryParams);

            // Execute main Query
            const results = await db.sequelize.query(selectQuery, {
                replacements: queryParams,
                type: QueryTypes.SELECT
            });

            return {
                data: results,
                total: totalCount,
                currentPage: getAllData ? null : parsedPage,
                totalPages: getAllData ? null : Math.ceil(totalCount / parsedLimit!),
                hasNextPage: getAllData ? false : parsedPage * parsedLimit! < totalCount,
                hasPreviousPage: getAllData ? false : parsedPage > 1
            };

        } catch (error) {
            logger.error(`Error finding leave_application_approver: ${error}`);
            throw error;
        }

    }
    async findById(id: number): Promise<leave_application_approver | null> {
        return await db.leave_application_approver.findByPk(id);
    }

    async findByApplicationId(application_id: number, approver_id: number): Promise<leave_application_approver | null> {
        return await db.leave_application_approver.findOne({
            where: { application_id, approver_id },
            order: [['approver_order', 'ASC']]
        });
    }
    async update(id: number, data: Partial<leave_application_approverCreationAttributes>): Promise<leave_application_approver | null> {
        const leave_application_approve = await this.findById(id);
        if (!leave_application_approve) {
            logger.error(`Leave Application approver with ID ${id} not found`);
            return null;
        }
        const update_Leave_Application_approver = await leave_application_approve.update(data, {
            where: { id: id },
            returning: true
        });
        logger.info(`Leave Application approver updated: ${JSON.stringify(update_Leave_Application_approver)}`);
        return update_Leave_Application_approver;
    }
}

export default new LeaveApplicationApproverRepository();