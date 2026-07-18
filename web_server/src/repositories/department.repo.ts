import { department } from './../models/department';
import { IDepartment } from '../interfaces/department';
import { logger } from './../utils/logger';
import { db } from "../models/init-models";
import { Op, Sequelize, where } from 'sequelize';


export class departmentRepository {
    async createDepartment(departmentData: IDepartment) {
        try {
            if (!departmentData.department_name || departmentData.department_name.trim() === "") {
                throw new Error('Department name is required');
            }
            const formattedData: any = {
                department_name: departmentData.department_name?.trim(),
                manager_id: departmentData.manager_id ?? null,
                location: departmentData.location ?? null,
                description: departmentData.description ?? null
            }

            // const formattedData: Omit<IDepartment, 'department_id' | 'created_at' | 'updated_at'> = {
            //     department_name: departmentData.department_name.trim(),
            //     manager_id: departmentData.manager_id ?? null,
            //     location: departmentData.location ?? null,
            //     description: departmentData.description ?? null
            // };

            const newDepartment = await db.department.create(formattedData);
            logger.info(`Department created: ${JSON.stringify(newDepartment)}`);
            return newDepartment;
        } catch (error) {
            logger.error(`Error creating department: `, error);
            throw error;
        }
    }
    async findDepartmentById(departmentId: number) {
        return await db.department.findByPk(departmentId);
    }

    async findAllDepartments(searchText?: string,
         limit?: number,
          page?: number,
           year?: number,
        companyId?: number,
        getAllData?: boolean
    ) {
        const parsedLimit = getAllData ? undefined : parseInt(String(limit), 10) || 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = getAllData ? undefined : (parsedPage -1) * parsedLimit!;

        const whereOptions: any = {}
        let formatedSearchText: string | null = null;

        if (searchText) {
            whereOptions[Op.or] = [
                { department_name: { [Op.like]: `%${searchText}%`  }  },
                { location: {  [Op.like]: `%${searchText}%`  }   },
                { description: { [Op.like]: `%${searchText}%`    }   },
            ];
            if (/\d{2}\/\d{2}\/\d{4}/.test(searchText)) {
                const [day, month, year] = searchText.split('/');

                formatedSearchText = `${year}-${month}-${day}`;
                whereOptions[Op.or].push(
                    Sequelize.where(
                        Sequelize.fn('DATE', Sequelize.col('department.created_at')),
                        '=',
                        formatedSearchText
                    )
                )
            }
        }
        if (companyId) {
            whereOptions.company_id = companyId;
        }

        // เพิ่มเงื่อนไขสำหรับปี (แก้ไข typo ด้วย)
        if (year) {
            whereOptions.created_at = {
                [Op.and]: [
                    Sequelize.where(
                        Sequelize.fn('YEAR', Sequelize.col('department.created_at')),
                        year
                    )
                ]
            };
        }
        
        try {
            const queryOptions: any = {
                where: whereOptions,
                attributes: ['department_id', 'department_name', 'manager_id', 'location', 'description', 'is_active', 'created_at', 'updated_at'],
                include: [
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

            if  (!getAllData) {
                queryOptions.limit = parsedLimit;
                queryOptions.offset = offset;
            }
            const departments = await db.department.findAndCountAll(queryOptions);
            return {
                data: departments.rows,
                total: departments.count,
                currentPage: getAllData ? null : parsedPage,
                totalPages: getAllData ? null : Math.ceil(departments.count / parsedLimit!),
                hasNextPage: getAllData ? false : parsedPage * parsedLimit! < departments.count,
                hasPreviousPage: getAllData ? false : parsedPage > 1
            };
            
        } catch (error) {
            logger.error(`Error finding departments: ${error}`);
            throw error;
        }
    }
    async updateDepartment(departmentId: number, departmentData: IDepartment) {
        const response = await this.findDepartmentById(departmentId);
        if (!response) {
            logger.error(`Department With ID ${departmentId} not found`)
        }

        const formattedData: any = {
                department_name: departmentData.department_name?.trim(),
                manager_id: departmentData.manager_id ?? null,
                location: departmentData.location ?? null,
                description: departmentData.description ?? null,
                updated_at: new Date()
            }

        return await db.department.update(formattedData, {
            where: {
                department_id: departmentId
            }
        });
    }

    async deleteDepartment(departmentId: number) {
        const response = await this.findDepartmentById(departmentId);
        if (!response) {
            logger.error(`Department With ID ${departmentId} not found`)
        }
        const deleted = await response?.update({ is_active: 0 },  { where: { department_id: departmentId } });
        return deleted;
    }

}

export const departmentRepo = new departmentRepository();