"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const position_controller_1 = __importDefault(require("../controllers/position.controller"));
const oauth_middleware_1 = __importDefault(require("../middlewares/oauth.middleware"));
const rateLimiter_1 = require("../middlewares/rateLimiter");
const router = (0, express_1.Router)();
router.use('/positions', oauth_middleware_1.default.protect);
router.use(rateLimiter_1.limiter);
router.post('/positions', position_controller_1.default.createPosition);
router.get('/positions', position_controller_1.default.getPositions);
router.get('/positions/:id', position_controller_1.default.getPositionById);
router.get('/positions/company/:companyId', position_controller_1.default.getPositionsByCompany);
router.get('/positions/department/:departmentId', position_controller_1.default.getPositionsByDepartment);
router.put('/positions/:id', position_controller_1.default.updatePosition);
router.delete('/positions/:id', position_controller_1.default.deletePosition);
exports.default = router;
//# sourceMappingURL=position.route.js.map