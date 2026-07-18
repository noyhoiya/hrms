"use strict";
// import { user } from './../models/user';
// src/routes/checkin.route.ts
// import express, { Request, Response } from 'express';
// import * as geolib from 'geolib';
// import asyncHandler from '../utils/asyncHandler';
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const attendance_record_controller_1 = __importDefault(require("../controllers/attendance_record.controller"));
const rateLimiter_1 = require("../middlewares/rateLimiter");
const router = (0, express_1.Router)();
router.use(rateLimiter_1.limiter);
router.post('/clock-in', attendance_record_controller_1.default.createAttendanceRecord);
router.get('/attendances', attendance_record_controller_1.default.getAttendances);
router.get('/attendances/date', attendance_record_controller_1.default.getAttendanceRecordBySearchRangeDate);
router.get('/attendances/employee/:employee_id', attendance_record_controller_1.default.getAttendanceRecordByEmpId);
router.get('/attendances/:id', attendance_record_controller_1.default.getAttendanceRecordById);
router.post('/clock-out', attendance_record_controller_1.default.clockOut);
// กำหนดตำแหน่งออฟฟิศและรัศมีที่อนุญาต (เปลี่ยนค่าได้ตามต้องการ)
// const officeLocation = { latitude: 17.985082, longitude: 102.600218 };  // 17.985082, 102.600218
// const allowedRadiusMeters = 50; // 50 เมตร
// // API สำหรับการเช็คอิน
// router.post('/clock-in', asyncHandler( async (req: Request, res: Response) => {
//     const userLocation = req.body;
//     console.log('==================check input: ', userLocation);
//     if (!userLocation || typeof userLocation.latitude !== 'number' || typeof userLocation.longitude !== 'number') {
//         return res.status(400).json({ error: 'ไม่พบข้อมูลตำแหน่งที่ถูกต้อง (latitude และ longitude)' });
//     }
//     // คำนวณระยะห่าง
//     const distanceInMeters = geolib.getDistance(officeLocation, userLocation);
//     console.log(`ເຈົ້າຢູ່ຫ່າງຈາກສຳນັກງານ: ${distanceInMeters} ແມັດ`);
//     // ตรวจสอบเงื่อนไขการเช็คอิน
//     if (distanceInMeters <= allowedRadiusMeters) {
//         res.status(200).json({ 
//             success: true,
//             message: 'ເຊັກອິນສຳເລັດ!',
//             distance: distanceInMeters.toFixed(2)
//         });
//     } else {
//         res.status(400).json({ 
//             success: false,
//             message: `ເຊັກອິນບໍ່ສຳເລັດ! ເຈົ້າຢູ່ຫ່າງຈາກສຳນັກງານ ${distanceInMeters.toFixed(2)} ແມັດ`,
//             distance: distanceInMeters.toFixed(2)
//         });
//     }
// }));
exports.default = router;
//# sourceMappingURL=attendance_record.route.js.map