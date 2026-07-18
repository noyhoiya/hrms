"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const password_service_1 = require("../services/password.service");
const init_models_1 = require("../models/init-models");
const sequelize_1 = require("sequelize");
const userFields = ['user_id', 'username', 'password_hash', 'email', 'employee_id', 'role_id'];
const findUserbyEmail = async (email) => {
    return await init_models_1.db.user.findOne({
        where: { email },
        attributes: userFields,
        include: [
            {
                model: init_models_1.db.employee,
                as: 'employee', // ต้องตรงกับ alias ที่กำหนดในความสัมพันธ์
                required: false, // LEFT JOIN
                attributes: ['employee_id', 'company_id'], // เลือกฟิลด์ที่ต้องการจาก employee
                include: [
                    {
                        model: init_models_1.db.company,
                        as: 'company', // ต้องตรงกับ alias ที่กำหนดในความสัมพันธ์
                        required: false, // LEFT JOIN
                        attributes: ['company_id'], // เลือกฟิลด์ที่ต้องการจาก company
                    },
                ],
            },
        ],
        raw: true // Add this to get a plain object
    });
};
const findUserByID = async (id) => {
    return await init_models_1.db.user.findOne({
        where: { user_id: id },
        attributes: userFields,
        include: [
            {
                model: init_models_1.db.employee,
                as: 'employee', // ต้องตรงกับ alias ที่กำหนดในความสัมพันธ์
                required: false, // LEFT JOIN
                attributes: ['employee_id', 'company_id'], // เลือกฟิลด์ที่ต้องการจาก employee
                include: [
                    {
                        model: init_models_1.db.company,
                        as: 'company', // ต้องตรงกับ alias ที่กำหนดในความสัมพันธ์
                        required: false, // LEFT JOIN
                        attributes: ['company_id'], // เลือกฟิลด์ที่ต้องการจาก company
                    },
                ],
            },
        ],
        raw: true // Add this to get a plain object
    });
};
const findUserByEmpID = async (employeeId) => {
    return await init_models_1.db.user.findOne({
        where: { employee_id: employeeId },
        attributes: userFields,
        include: [
            {
                model: init_models_1.db.employee,
                as: 'employee', // ต้องตรงกับ alias ที่กำหนดในความสัมพันธ์
                required: false, // LEFT JOIN
                attributes: ['employee_id', 'company_id'], // เลือกฟิลด์ที่ต้องการจาก employee
                include: [
                    {
                        model: init_models_1.db.company,
                        as: 'company', // ต้องตรงกับ alias ที่กำหนดในความสัมพันธ์
                        required: false, // LEFT JOIN
                        attributes: ['company_id'], // เลือกฟิลด์ที่ต้องการจาก company
                    },
                ],
            },
        ],
        raw: true // Add this to get a plain object
    });
};
const createUser = async (userData) => {
    return await init_models_1.db.user.create(userData);
};
const findAllUsers = async (searchText, limit, page, key) => {
    const parsedLimit = parseInt(String(limit), 10) || 10;
    const parsedPage = parseInt(String(page), 10) || 1;
    const offset = (parsedPage - 1) * parsedLimit;
    const whereOptions = {
        [sequelize_1.Op.or]: [
            { username: { [sequelize_1.Op.like]: `%${searchText}%` } },
            { email: { [sequelize_1.Op.like]: `%${searchText}%` } },
        ]
    };
    const users = await init_models_1.db.user.findAndCountAll({
        where: whereOptions,
        limit: parsedLimit,
        offset: offset,
    });
    return {
        data: users.rows,
        total: users.count,
        currentPage: parsedPage,
    };
};
const updateUser = async (userId, userData) => {
    const User = await findUserByID(userId);
    if (!User) {
        throw new Error('User not found');
    }
    // Remove password if it exists in the input
    const { password, ...dataWithoutPassword } = userData;
    return await init_models_1.db.user.update(dataWithoutPassword, {
        where: { user_id: userId }
    });
};
const deleteUser = async (userId) => {
    const User = await findUserByID(userId);
    if (!User) {
        throw new Error('User not found');
    }
    return await init_models_1.db.user.update({
        is_active: 0,
        updated_at: new Date(),
    }, {
        where: { user_id: userId }
    });
};
const changeUserPassword = async (userId, Password, newPassword) => {
    const User = await findUserByID(userId);
    if (!User) {
        throw new Error('User not found');
    }
    const hashedNewPassword = await password_service_1.PasswordService.hashPassword(newPassword);
    return await init_models_1.db.user.update({
        password_hash: hashedNewPassword,
        updated_at: new Date()
    }, {
        where: { user_id: userId }
    });
};
exports.default = { findUserbyEmail, findUserByID, createUser, findAllUsers, updateUser, changeUserPassword, findUserByEmpID };
//# sourceMappingURL=user.repo.js.map