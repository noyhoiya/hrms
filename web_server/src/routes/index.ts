// index

import User from './user.route';
import Employee from './employee.route';
import LeaveApplication from './leave_application.route';
import LeaveApprover from './leave_approver.route';
import Position from './position.route';
import Department from './department.route'
import Auth from './auth.route';
import LeaveType from './leave_type.route'
import checkIn from './attendance_record.route'
import AttendanceConfig from './attendance_config.route'

import express from 'express';
const router = express.Router();


router.use(Auth);
router.use(User);
// router.use('/employees', Employee);
router.use(Employee);
router.use(Position);
router.use(Department);
router.use(LeaveType);
router.use(LeaveApplication);
router.use(LeaveApprover);
router.use(checkIn);
router.use(AttendanceConfig);


export default router;

