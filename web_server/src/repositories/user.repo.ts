import { PasswordService } from '../services/password.service';
import { db } from '../models/init-models';
import { Op, where } from 'sequelize';

const userFields = ['user_id', 'username', 'password_hash', 'email', 'employee_id', 'role_id'];
const findUserbyEmail = async (email: string) => {
    return await db.user.findOne({ 
        where: { email },
        attributes: userFields,
        include: [
      {
        model: db.employee,
        as: 'employee', // ต้องตรงกับ alias ที่กำหนดในความสัมพันธ์
        required: false, // LEFT JOIN
        attributes: ['employee_id', 'company_id'], // เลือกฟิลด์ที่ต้องการจาก employee
        include: [
          {
            model: db.company,
            as: 'company', // ต้องตรงกับ alias ที่กำหนดในความสัมพันธ์
            required: false, // LEFT JOIN
            attributes: ['company_id'], // เลือกฟิลด์ที่ต้องการจาก company
          },
        ],
      },
    ],
        raw: true // Add this to get a plain object
    });
}

const findUserByID = async (id: number) => {
    return await db.user.findOne({
        where: { user_id: id },
        attributes: userFields,
        include: [
      {
        model: db.employee,
        as: 'employee', // ต้องตรงกับ alias ที่กำหนดในความสัมพันธ์
        required: false, // LEFT JOIN
        attributes: ['employee_id', 'company_id'], // เลือกฟิลด์ที่ต้องการจาก employee
        include: [
          {
            model: db.company,
            as: 'company', // ต้องตรงกับ alias ที่กำหนดในความสัมพันธ์
            required: false, // LEFT JOIN
            attributes: ['company_id'], // เลือกฟิลด์ที่ต้องการจาก company
          },
        ],
      },
    ],
        raw: true // Add this to get a plain object
    });
}

const findUserByEmpID = async (employeeId: number) => {
    return await db.user.findOne({
        where: { employee_id: employeeId },
        attributes: userFields,
        include: [
      {
        model: db.employee,
        as: 'employee', // ต้องตรงกับ alias ที่กำหนดในความสัมพันธ์
        required: false, // LEFT JOIN
        attributes: ['employee_id', 'company_id'], // เลือกฟิลด์ที่ต้องการจาก employee
        include: [
          {
            model: db.company,
            as: 'company', // ต้องตรงกับ alias ที่กำหนดในความสัมพันธ์
            required: false, // LEFT JOIN
            attributes: ['company_id'], // เลือกฟิลด์ที่ต้องการจาก company
          },
        ],
      },
    ],
        raw: true // Add this to get a plain object
    });
}

const createUser = async (userData: any) => {
    return await db.user.create(userData);
}

const findAllUsers = async (searchText: string, limit: number, page: number, key: string) => {
    const parsedLimit = parseInt(String(limit), 10) || 10;
    const parsedPage = parseInt(String(page), 10) || 1;
    const offset = (parsedPage - 1) * parsedLimit;

    const whereOptions: any = {
        [Op.or]: [
            { username: { [Op.like]: `%${searchText}%` } },
            { email: { [Op.like]: `%${searchText}%` } },
        ]
    };

    const users = await db.user.findAndCountAll({
        where: whereOptions,
        limit: parsedLimit,
        offset: offset,

    });
    return {
        data: users.rows,
        total: users.count,
        currentPage: parsedPage,
    };
    
}

const updateUser = async (userId: number, userData: any) => {
    const User = await findUserByID(userId);
    if (!User) {
        throw new Error('User not found');
    }
    // Remove password if it exists in the input
    const { password, ...dataWithoutPassword } = userData;
    return await db.user.update(dataWithoutPassword, 
        {
        where: { user_id: userId } 
    });

}

const deleteUser = async (userId: number) => {
    const User = await findUserByID(userId);
    if (!User) {
        throw new Error('User not found');
    }
    return await db.user.update(
        {
            is_active: 0,
            updated_at: new Date(),
        },
        {
            where: { user_id: userId }
        }

    )
}

const changeUserPassword = async (userId: number, Password: string, newPassword: string) => {
    const User = await findUserByID(userId);
    if (!User) {
        throw new Error('User not found');
    }

    const hashedNewPassword = await PasswordService.hashPassword(newPassword);
    return await db.user.update(
        { 
            password_hash: hashedNewPassword,
            updated_at: new Date()
        },
        {
            where: { user_id: userId }
        }
    );
}



export default { findUserbyEmail, findUserByID, createUser, findAllUsers, updateUser, changeUserPassword, findUserByEmpID };