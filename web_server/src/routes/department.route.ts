import { Router } from 'express';
import DepartmentController from '../controllers/department.controller';
import { limiter } from '../middlewares/rateLimiter';

const router = Router();

// router.use('/departments', auth.protect);
router.use(limiter);

router.post('/departments', DepartmentController.createDepartment);
router.get('/departments', DepartmentController.getDepartments);
router.get('/departments/company/:companyId', DepartmentController.getPositionsByCompany);
router.get('/departments/:id', DepartmentController.getDepartmentById);
router.put('/departments/:id', DepartmentController.updateDepartment);

export default router;