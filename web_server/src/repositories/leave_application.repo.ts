import { company } from './../models/company';
import { employee } from './../models/employee';
import { leave_application, leave_applicationCreationAttributes } from '../models/leave_application';
// import { IFindOptions } from '../interfaces/pagination';
import { db } from "../models/init-models";
import { logger } from "../utils/logger";
import { Op, Sequelize, QueryTypes, where } from 'sequelize';

class LeaveApplicationRepository {
  async create(data: leave_applicationCreationAttributes): Promise<leave_application> {
    try {
      // Clean the data before creating
      const cleanData = { ...data };

      // Ensure employee_id is a number
      if (cleanData.employee_id && typeof cleanData.employee_id === 'object') {
        cleanData.employee_id = (cleanData.employee_id as any).id || (cleanData.employee_id as any).employee_id;
      }

      // Convert to number if it's a string
      if (typeof cleanData.employee_id === 'string') {
        cleanData.employee_id = parseInt(cleanData.employee_id, 10);
      }

      const newLeave_app = await db.leave_application.create(cleanData);
      logger.info(`Leave Application created: ${JSON.stringify(newLeave_app)}`);

      return newLeave_app;
    } catch (error) {
      logger.error(`Error creating leave application`, error);
      throw error;
    }
    // try {
    //   const newLeave_app = await db.leave_application.create(data);
    //   logger.info(`Leave Application created: ${JSON.stringify(newLeave_app)}`);

    //   return newLeave_app;
    // } catch (error) {
    //   logger.error(`Error creating leave application`, error);
    //   throw error;
    // }
  }

  async findAll(searchText?: string,
    limit?: number,
    page?: number,
    year?: number,
    employeeId?: number,
    companyId?: number,
    getAllData?: boolean) {
    //  const parsedLimit = getAllData ? undefined : parseInt(String(limit), 10) || 10;
    const parsedLimit = limit && limit > 0 ? Math.min(limit, 100) : 10;
    const parsedPage = parseInt(String(page), 10) || 1;
    const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit!;

    const whereOptions: any = {}
    let formattedSearchText: string | null = null;

    if (searchText && searchText.trim()) {
      const trimmedSearchText = searchText.trim();
      whereOptions[Op.or] = [
        { reason: { [Op.like]: `%${trimmedSearchText}%` } },
        { status: { [Op.like]: `%${trimmedSearchText}%` } },
        { rejection_reason: { [Op.like]: `%${trimmedSearchText}%` } },
        { emergency_contact: { [Op.like]: `%${trimmedSearchText}%` } },
        { first_day_period: { [Op.like]: `%${trimmedSearchText}%` } },
        { last_day_period: { [Op.like]: `%${trimmedSearchText}%` } },

      ];

      // Date search with better regex and validation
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
          formattedSearchText = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
          whereOptions[Op.or].push(
            Sequelize.where(
              Sequelize.fn('DATE', Sequelize.col('leave_application.created_at')),
              '=',
              formattedSearchText
            )
          );
        }
      }
    }

    if (companyId && companyId > 0) {
      whereOptions.company_id = companyId;
    }

    if (employeeId && employeeId > 0) {
      whereOptions.employee_id = employeeId;
    }

    if (year && year >= 1900 && year <= new Date().getFullYear() + 10) {
      whereOptions.created_at = {
        [Op.and]: [
          Sequelize.where(
            Sequelize.fn('YEAR', Sequelize.col('leave_application.created_at')),
            year
          )
        ]
      };
    }

    try {
      const queryOptions: any = {
        where: whereOptions,
        include: [
          {
            model: db.employee,
            as: 'employee',
            attributes: ['employee_id', 'first_name', 'last_name'],
            required: false
          },
          {
            model: db.leave_type,
            as: 'leave_type',
            attributes: ['leave_type_id', 'leave_type_name'],
            required: false
          },
          // {
          //     model: db.company,
          //     as: 'company',
          //     attributes: ['company_id', 'company_name'],
          //     required: false
          // }
        ],
        order: [['created_at', 'DESC']],
        distinct: true
      };

      if (!getAllData) {
        queryOptions.limit = parsedLimit;
        queryOptions.offset = offset;
      }
      // Log query for debugging (remove in production)
      console.log('Query options:', JSON.stringify(queryOptions, null, 2));

      const leave_applications = await db.leave_application.findAndCountAll(queryOptions);

      return {
        data: leave_applications.rows,
        total: leave_applications.count,
        currentPage: getAllData ? null : parsedPage,
        totalPages: getAllData ? null : Math.ceil(leave_applications.count / parsedLimit!),
        hasNextPage: getAllData ? false : parsedPage * parsedLimit! < leave_applications.count,
        hasPreviousPage: getAllData ? false : parsedPage > 1
      };

    } catch (error) {
      logger.error(`Error finding leave_application: ${error}`);
      throw error;
    }
  }

  async findById(id: number): Promise<leave_application | null> {
    return await db.leave_application.findByPk(id);
  }

  async update(id: number, data: Partial<leave_applicationCreationAttributes>): Promise<leave_application | null> {
    const leave_application = await this.findById(id);
    if (!leave_application) {
      logger.error(`Leave Application with ID ${id} not found`);
      return null;
    }
    // Transform employee_id if it's an object
    const cleanData = { ...data };
    if (cleanData.employee_id && typeof cleanData.employee_id === 'object') {
      cleanData.employee_id = (cleanData.employee_id as any).id || (cleanData.employee_id as any).employee_id;
    }

    const update_Leave_Application = await leave_application.update(cleanData, {
      where: { application_id: id },
      returning: true
    });

    logger.info(`Leave Application updated: ${JSON.stringify(update_Leave_Application)}`);
    return update_Leave_Application;
  }

  async delete(id: number): Promise<boolean> {
    const leave_application = await this.findById(id);
    if (!leave_application) {
      logger.error(`Leave Application with ID ${id} not found`);
      return false;
    }

    await db.leave_application.destroy({ where: { application_id: id } });
    logger.info(`Leave Application with ID ${id} deleted`);
    return true;
  }

  async statusApplication(employee_Id?: number, application_Id?: number, company_Id?: number, getAllData?: boolean) {
    try {
      let whereConditions: string[] = [];
      let queryParams: any[] = [];
      // let paramIndex = 1;

      console.log('getAllData value: ', getAllData);

      const hasSpecificFilter =
        (employee_Id !== undefined && employee_Id !== null && employee_Id > 0) ||
        (application_Id !== undefined && application_Id !== null && application_Id > 0);

      let selectQuery = `
        SELECT 
        la.employee_id,
         la.application_id,
         la.status AS leave_status,
          laa.approver_id,
           e.first_name, 
           laa.status AS approval_status  
         FROM ssb.leave_application la 
          LEFT JOIN leave_application_approver laa on la.application_id = laa.application_id 
          LEFT JOIN leave_approver lap on laa.approver_id = lap.approver_id
          LEFT JOIN employee e on lap.employee_id = e.employee_id
          LEFT JOIN employee e_app on e_app.employee_id = la.employee_id
          `;

      if (company_Id !== undefined && company_Id !== null && company_Id > 0) {
        selectQuery += ` LEFT JOIN company c on c.company_id = e.company_id`;
        whereConditions.push(`c.company_id = ?`)
        queryParams.push(company_Id);
      }

      if (employee_Id !== undefined && employee_Id !== null && employee_Id > 0) {
        whereConditions.push(`la.employee_id = ?`);
        queryParams.push(employee_Id);
      }

      if (application_Id !== undefined && application_Id !== null && application_Id > 0) {
        whereConditions.push(`la.application_id = ?`)
        queryParams.push(application_Id);
      }

      if (hasSpecificFilter) {
        // มี filter เจาะจง → ใช้ WHERE ตามปกติ
      } else {
        // ไม่มี filter เจาะจง → ดึงทั้งหมด (ไม่ต้องเช็ค getAllData)
        // หมายเหตุ: getAllData ถูกละเลยโดยเจตนา
      }

      // Add WHERE clause if conditions exist 
      if (whereConditions.length > 0) {
        selectQuery += ` WHERE ${whereConditions.join(' AND ')}`;
      }

      // Add ORDER BY
      selectQuery += ` ORDER BY lap.approver_order ASC`;

      console.log('SQL Query:', selectQuery);
      console.log('Query Params:', queryParams);

      // Execute main Query
      const results = await db.sequelize.query(selectQuery, {
        replacements: queryParams,
        type: QueryTypes.SELECT
      });

      return results;
    } catch (error) {
      logger.error(`Error finding statusApplication: ${error}`);
      throw error;
    }
  }
}

export default new LeaveApplicationRepository();
