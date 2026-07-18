import { db } from "../models/init-models";
import { logger } from "../utils/logger";
import { Op, Sequelize } from 'sequelize';

export class EmployeeRepository {
    async createEmployee(employeeData: any) {
        const allMember = await db.employee.count();
        let nextNumber = 1;
        nextNumber = allMember > 0 ? allMember + 1 : 1;
        console.log('this employee data is ========', employeeData);
        return await db.employee.create({
            ...employeeData, 
            employee_code: `s${nextNumber}` // Example of generating a unique employee code
        });

    }

    async findEmployeeById(employeeId: number) {
        return await db.employee.findOne({
            where: {
                employee_id: employeeId,
                status: 'Active'
            }
        });
    }

    async findEmployeeByEmail(email: string) {
    return await db.employee.findOne({
        where: {
            email,
            status: 'Active'
        }
    });
}

    async findAllEmployees(searchText?: string,
         limit?: number,
          page?: number,
           year?: number,
        companyId?: number,
        getAllData?: boolean) {
        const parsedLimit = getAllData ? undefined : parseInt(String(limit), 10) || 10;
        const parsedPage = parseInt(String(page), 10) || 1;
        const offset = getAllData ? undefined : (parsedPage - 1) * parsedLimit!;

        const whereOptions: any = {
            status: 'Active'
        }
        let formatedSearchText: string | null = null;
        

        if (searchText) {
            whereOptions[Op.or] = [
                { first_name: { [Op.like]: `%${searchText}%` } },
                { last_name: { [Op.like]: `%${searchText}%` } },
                { email: { [Op.like]: `%${searchText}%` } },
                { phone: { [Op.like]: `%${searchText}%` } },
                { address: { [Op.like]: `%${searchText}%` } },
                
            ]
            if (/\d{2}\/\d{2}\/\d{4}/.test(searchText)) {
                const [day, month, year] = searchText.split('/');

                formatedSearchText = `${year}-${month}-${day}`;
                whereOptions[Op.or].push(
                    Sequelize.where(
                            Sequelize.fn('DATE', Sequelize.col('hire_date')),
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
                        Sequelize.fn('YEAR', Sequelize.col('employee.created_at')),
                        year
                    )
                ]
            }
        }

        try {
            const queryOptions: any = {
                where: whereOptions,
                include: [
                      // เพิ่ม include สำหรับ company ถ้าต้องการ
                    {
                        model: db.company,
                        as: 'company',
                        attributes: ['company_id', 'company_name'],
                        required: false
                    }
                ],
                order: [['created_at', 'DESC']]
            };

            if (!getAllData) {
                queryOptions.limit = parsedLimit;
                queryOptions.offset = offset;
            }
            const employee = await db.employee.findAndCountAll(queryOptions)
            return {
            data: employee.rows,
            total: employee.count,
            currentPage: getAllData ? null : parsedPage,
                totalPages: getAllData ? null : Math.ceil(employee.count / parsedLimit!),
                hasNextPage: getAllData ? false : parsedPage * parsedLimit! < employee.count,
                hasPreviousPage: getAllData ? false : parsedPage > 1
        };
        } catch (error) {
            logger.error(`Error finding employee: ${error}`);
            throw error;
        }
    }

    async updateEmployee(employeeId: number, employeeData: any) {
        const employee = await this.findEmployeeById(employeeId);
        if (!employee) {
            logger.error(`Employee with ID ${employeeId} not found`);
        }
        return await db.employee.update(employeeData,
            {            
                where: { employee_id: employeeId }
            }
        );
    }

    async deleteEmployee(employeeId: number) {
        const employee = await this.findEmployeeById(employeeId);
        if (!employee) {
            logger.error(`Employee with ID ${employeeId} not found`);
            return null;
        }
        return await db.employee.update(
            {  
                status: 'Terminated'
            },
            {
              where: {  employee_id: employeeId },  
            }
        );
    }



}

export const employeeRepo = new EmployeeRepository();