import { Router } from 'express';
import PositionController from '../controllers/position.controller';
import auth from '../middlewares/oauth.middleware'
import { limiter } from '../middlewares/rateLimiter';


const router = Router();

router.use('/positions', auth.protect);
router.use(limiter);

router.post('/positions', PositionController.createPosition);
router.get('/positions', PositionController.getPositions);
router.get('/positions/:id', PositionController.getPositionById);
router.get('/positions/company/:companyId', PositionController.getPositionsByCompany);
router.get('/positions/department/:departmentId', PositionController.getPositionsByDepartment);
router.put('/positions/:id', PositionController.updatePosition);
router.delete('/positions/:id', PositionController.deletePosition);

export default router;
