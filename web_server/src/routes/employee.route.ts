import { Router } from 'express';
import employeeController from '../controllers/employee.controller';
import asyncHandler from '../utils/asyncHandler';
import auth from '../middlewares/oauth.middleware'

const router = Router();

// router.use('/employee', auth.protect);
router.post('/employee', asyncHandler(employeeController.createEmployee));
router.get('/employee', asyncHandler(employeeController.getAllEmployees));
router.get('/employee/company/:companyId', asyncHandler(employeeController.getEmployeesByCompany));
router.get('/employee/:id', asyncHandler(employeeController.getEmployeeById));
router.delete('/employee/:id', asyncHandler(employeeController.deleteEmployee));
router.put('/employee/:id', asyncHandler(employeeController.updateEmployee));

export default router;