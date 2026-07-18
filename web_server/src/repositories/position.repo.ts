import { department } from './../models/department';
import { IPositions } from '../interfaces/position';
import { db } from "../models/init-models";
import { logger } from "../utils/logger";
import { Op, Sequelize, where } from "sequelize";


export class PositionRepository {

    async createPosition(positionData: IPositions) {
        try {
            console.log('Creating position with data:', positionData);
            if (positionData.department_id) {
                const department = await db.department.findByPk(positionData.department_id);
                if (!department) {
                    throw new Error(`Department ID ${positionData.department_id} does not exist`);
                }
            }

            const newPosition = await db.position.create({
                position_title: positionData.position_title,
                department_id: positionData.department_id,
                job_description: positionData.job_description,
                minimum_salary: positionData.min_salary,
                maximum_salary: positionData.max_salary,
                is_management: positionData.is_management ? 1 : 0
            });
            logger.info(`Position created: ${JSON.stringify(newPosition)}`);
            return newPosition;
        } catch (error) {
            logger.error(`Error creating position: `, error);
            throw error;
        }
    }

    async findPositionById(positionId: number) {
        return await db.position.findOne({
            where: { position_id: positionId, is_active: 1 }
        });
    }

    async findAllPositions(searchText?: string,
        limit?: number,
        page?: number,
        year?: number,
        companyId?: number,
        departmentId?: number,
        getAllData?: boolean) {
        const parsedLimit = getAllData ? undefined : parseInt(String(limit), 10) || 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit!;

        const whereOptions: any = {
            is_active: 1
        }
        let formatedSearchText: string | null = null;

        if (searchText) {
            whereOptions[Op.or] = [
                { position_title: { [Op.like]: `%${searchText}` } },
                { job_description: { [Op.like]: `%${searchText}` } },
                { '$department.department_name$': { [Op.like]: `%${searchText}` } },
            ];

            if (/\d{2}\/\d{2}\/\d{4}/.test(searchText)) {
                const [day, month, year] = searchText.split('/');

                formatedSearchText = `${year}-${month}-${day}`;
                whereOptions[Op.or].push(
                    Sequelize.where(
                        Sequelize.fn('DATE', Sequelize.col('position.created_at')),
                        '=',
                        formatedSearchText
                    )
                )
            }
        }

        // เพิ่มเงื่อนไขสำหรับ company_id
        if (companyId) {
            whereOptions.company_id = companyId;
        }

        // เพิ่มเงื่อนไขสำหรับ department_id
        if (departmentId) {
            whereOptions.department_id = departmentId;
        }

        // เพิ่มเงื่อนไขสำหรับปี (แก้ไข typo ด้วย)
        if (year) {
            whereOptions.created_at = {
                [Op.and]: [
                    Sequelize.where(
                        Sequelize.fn('YEAR', Sequelize.col('position.created_at')),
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
                        model: db.department,
                        as: 'department',
                        attributes: ['department_id', 'department_name'],
                        required: false
                    },
                    // เพิ่ม include สำหรับ company ถ้าต้องการ
                    // {
                    //     model: db.company,
                    //     as: 'company',
                    //     attributes: ['company_id', 'company_name'],
                    //     required: false
                    // }
                ],
                order: [['created_at', 'DESC']]
            };

            if (!getAllData) {
                queryOptions.limit = parsedLimit;
                queryOptions.offset = offset;
            }

            const positions = await db.position.findAndCountAll(queryOptions);
            return {
                data: positions.rows,
                total: positions.count,
                currentPage: getAllData ? null : parsedPage,
                totalPages: getAllData ? null : Math.ceil(positions.count / parsedLimit!),
                hasNextPage: getAllData ? false : parsedPage * parsedLimit! < positions.count,
                hasPreviousPage: getAllData ? false : parsedPage > 1
            };
        } catch (error) {
            logger.error(`Error finding positions:  ${error}`);
            throw error;
        }

    }
    async updatePosition(positionId: number, positionData: IPositions) {
        console.log('Updating position with data:', positionData);
        console.log('Position ID:', positionId);
        const position = await this.findPositionById(positionId);
        if (!position) {
            logger.error(`Position with ID ${positionId} not found`)
        }
        const newPosition = await db.position.update({
                position_title: positionData.position_title,
                department_id: positionData.department_id,
                job_description: positionData.job_description,
                minimum_salary: positionData.min_salary,
                maximum_salary: positionData.max_salary,
                is_management: positionData.is_management ? 1 : 0
            }, {
                where: {
                position_id: positionId
            }
        });
        logger.info(`Position updated: ${JSON.stringify(newPosition)}`);
        return newPosition;
    }
    async deletePosition(positionId: number) {
        const position = await this.findPositionById(positionId);
        if (!position) {
            logger.error(`Position with ID ${positionId} not found`);
        }
        return await db.position.update(
            {
                is_active: 0
            },
            {
                where: { position_id: positionId }
            }
        )
    }
}

export const positionRepo = new PositionRepository();