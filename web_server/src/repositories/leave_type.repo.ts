
import { leave_type, leave_typeCreationAttributes } from '../models/leave_type'
import { db } from '../models/init-models';
import { logger } from '../utils/logger';
import { Op, Sequelize, where } from "sequelize";

export class LeaveTypeRepository {
    async create(data: leave_typeCreationAttributes): Promise<leave_type> {
        try {
            const newLeave_type = await db.leave_type.create(data);
            logger.info(`Leave_type created: ${JSON.stringify(newLeave_type)}`);
            return newLeave_type;
        } catch (error) {
            logger.error(`Error creating leave_type: `, error);
            throw error;
        }
    }
    async findById(id: number): Promise<leave_type | null> {
        return await db.leave_type.findByPk(id);
    }

    async findAll(searchText?: string, 
        limit?: number,
        page?: number,
        year?: number,
        companyId?: number,
        getAllData?: boolean) {
           const parsedLimit = getAllData ? undefined : parseInt(String(limit), 10) || 10;
           const parsedPage = parseInt(String(page), 10) || 1;
           const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit!;
           
           const whereOptions: any = {}
           let formatedSearchText: string | null = null;

           if (searchText) {
            whereOptions[Op.or] = [
                {   leave_type_name: { [Op.like]: `%${searchText}%`   } },
                {   description: {  [Op.like]: `%${searchText}%`    } },

            ];
            if (/\d{2}\/\d{2}\/\d{4}/.test(searchText)) {
                            const [day, month, year] = searchText.split('/');
            
                            formatedSearchText = `${year}-${month}-${day}`;
                            whereOptions[Op.or].push(
                                Sequelize.where(
                                    Sequelize.fn('DATE', Sequelize.col('leave_type.created_at')),
                                    '=',
                                    formatedSearchText
                                )
                            )
                        }
           }
           
           if (companyId) {
            whereOptions.company_id = companyId;
           }

           if (year) {
            whereOptions.created_at = {
                [Op.and]: [
                    Sequelize.where(
                        Sequelize.fn('YEAR', Sequelize.col('leave_type.created_at')),
                        year
                    )
                ]
            }
           }

           try {
                const queryOptions: any = {
                    where: whereOptions,
                    // include: [
                    //     {
                    //         model: db.company,
                    //         as: 'company',
                    //         attributes: ['company_id', 'company_name'],
                    //         required: false
                    //     }
                    // ]
                    order: [['created_at','DESC']]
                };

            if (!getAllData) {
                queryOptions.limit = parsedLimit;
                queryOptions.offset = offset;
            }

            const leave_types = await db.leave_type.findAndCountAll(queryOptions);
            return {
                data: leave_types.rows,
                total: leave_types.count,
                currentPage: getAllData ? null : parsedPage,
                totalPages: getAllData ? null : Math.ceil(leave_types.count / parsedLimit!),
                hasNextPage: getAllData ? false : parsedPage * parsedLimit! < leave_types.count,
                hasPreviousPage: getAllData ? false : parsedPage > 1
            };

           } catch (error) {
                logger.error(`Error finding leave_type: ${error}`);
                throw error;
           }
        }
        async update(id: number, data: Partial<leave_typeCreationAttributes>): Promise<leave_type | null> {
            const leave_types = await this.findById(id);
            if (!leave_types) {
                logger.error(`Leave Type with ID ${id} not found`);
                return null;
            }

            const updateLeaveType = await leave_types.update(data, {
                where: { leave_type_id: id }
            });
            logger.info(`Leave Type updated: ${JSON.stringify(updateLeaveType)}`);
            return updateLeaveType;
        }

        async delete(id: number): Promise<boolean> {
            const leave_types = await this.findById(id);
            if (!leave_types) {
                logger.error(`Leave Type with ID ${id} not found`);
                return false;
            }
            await leave_types.destroy();
            logger.info(`Leave type with ID ${id} deleted`);
            return true;
        }
}

export const leaveTypeRepo = new LeaveTypeRepository();