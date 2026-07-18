import { employee } from './../models/employee';
import { leave_approver, leave_approverCreationAttributes } from '../models/leave_approver';
import { db } from "../models/init-models";
import { logger } from "../utils/logger";
import { Op, QueryTypes, Sequelize, where } from 'sequelize';

class LeaveApproverRepository {
  async create(data: leave_approverCreationAttributes): Promise<leave_approver> {
    try {
        const newApprover = await db.leave_approver.create(data);
        logger.info(`Leave approver created: ${JSON.stringify(newApprover)}`);
        return newApprover;
    } catch (error) {
        logger.error(`Error creating leave approver: `, error);
        throw error;
    }
  }

  async findById(id: number): Promise<leave_approver | null> {
    return await db.leave_approver.findOne({
      where: { approver_id: id, is_active: 1 }
    });
  }

  async findByEmpID(employee_id: number) {
          try {
              let selectQuery = `
                  SELECT a.approver_order AS app_order
                      FROM leave_approver a
                        WHERE a.employee_id = ${employee_id}
                        AND a.is_active = 1`;

              const result: any[] = await db.sequelize.query(selectQuery, { type: QueryTypes.SELECT })

              if (!result) {
                logger.error('Error finding leave_approver not found');
                return null;
              }
              logger.info(`Leave approver found: ${JSON.stringify(result)}`);
              return result;
  
          } catch (error) {
              logger.error(`Error finding leave_approver: ${error}`);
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

    const whereOptions: any = {
        is_active: 1
    }
    let formattedSearchText: string | null = null;

    if (searchText && searchText.trim()) {
      const trimmedSearchText = searchText.trim();
      whereOptions[Op.or] = [
        { approver_order: { [Op.like]: `%${trimmedSearchText}%` } },
        { department_id: { [Op.like]: `%${trimmedSearchText}%` } },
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
              Sequelize.fn('DATE', Sequelize.col('leave_approver.created_at')),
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
      whereOptions.create_at = {
        [Op.and]: [
                  Sequelize.where(
                    Sequelize.fn('YEAR', Sequelize.col('leave_approver.created_at')),
                    year
                  )
                ]
      }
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
          {
            model: db.department,
            as: 'department',
            attributes: ['department_id', 'department_name'],
            required: false
          },
          // {
          //     model: db.company,
          //     as: 'company',
          //     attributes: ['company_id', 'company_name'],
          //     required: false
          // },
        ],
        order: [['created_at', 'DESC']],
        distinct: true
      }
      if (!getAllData) {
        queryOptions.limit = parsedLimit;
        queryOptions.offset = offset;
      }

      console.log('Query options:', JSON.stringify(queryOptions, null, 2));
      
      const leave_approvers = await db.leave_approver.findAndCountAll(queryOptions);

      return {
        data: leave_approvers.rows,
        total: leave_approvers.count,
        currentPage: getAllData ? null : parsedPage,
        totalPages: getAllData ? null : Math.ceil(leave_approvers.count / parsedLimit!),
        hasNextPage: getAllData ? false : parsedPage * parsedLimit! < leave_approvers.count,
        hasPreviousPage: getAllData ? false : parsedPage > 1
      };

    } catch (error) {
      logger.error(`Error finding leave_approver: ${error}`);
      throw error;
    }
  }
  async findApprover(department: number, approverOrder: number) {
          try {
              let selectQuery = `
                  SELECT a.employee_id AS approver_employee_id
                      FROM leave_approver a
                        WHERE (a.department_id = ${department} OR a.department_id IS NULL)
                      AND a.approver_order = ${approverOrder};
                      AND a.is_active = 1`;
              const result: any[] = await db.sequelize.query(selectQuery, { type: QueryTypes.SELECT })

              if (!result) {
                logger.error('Error finding leave_approver not found');
                return null;
              }
              logger.info(`Leave approver found: ${JSON.stringify(result)}`);
              return result;
  
          } catch (error) {
              logger.error(`Error finding leave_approver: ${error}`);
              throw error;
          }
      }
  async update(id: number, data: Partial<leave_approverCreationAttributes>): Promise<leave_approver | null> {
    console.log('Update data:', data);
    console.log('Update ID:', id);
    const approver = await this.findById(id);
    if (!approver) {
        logger.error(`Leave approver with ID ${id} not found`);
        return null;
    }

    const updatedApprover = await approver.update(data, { where: { approver_id: id, is_active: 1 } });
    console.log('Updated approver:', updatedApprover.toJSON());
    logger.info(`Leave approver updated: ${JSON.stringify(updatedApprover)}`);
    return updatedApprover;
  }

  async delete(id: number): Promise<boolean> {
    const approver = await this.findById(id);
    if (!approver) {
        logger.error(`Leave approver with ID ${id} not found`);
        return false;
    }

    await approver.update({ is_active: 0 }, { where: { approver_id: id, is_active: 1 } });
    logger.info(`Leave approver with ID ${id} deleted`);
    return true;
  }
}

export const leaveApproverRepo = new LeaveApproverRepository();