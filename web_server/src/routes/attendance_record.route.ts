// import { user } from './../models/user';
// src/routes/checkin.route.ts
// import express, { Request, Response } from 'express';
// import * as geolib from 'geolib';
// import asyncHandler from '../utils/asyncHandler';

import { Router } from 'express';
import attendance_recordController from '../controllers/attendance_record.controller';
import { limiter } from '../middlewares/rateLimiter';

const router = Router();

router.use(limiter);

router.post('/clock-in', attendance_recordController.createAttendanceRecord);
router.get('/attendances', attendance_recordController.getAttendances);
router.get('/attendances/date', attendance_recordController.getAttendanceRecordBySearchRangeDate);
router.get('/attendances/employee/:employee_id', attendance_recordController.getAttendanceRecordByEmpId);
router.get('/attendances/:id', attendance_recordController.getAttendanceRecordById);
router.post('/clock-out', attendance_recordController.clockOut);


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

export default router;