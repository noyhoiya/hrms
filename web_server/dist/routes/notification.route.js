"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const notification_controller_1 = __importDefault(require("../controllers/notification.controller"));
const rateLimiter_1 = require("../middlewares/rateLimiter");
const router = (0, express_1.Router)();
router.use(rateLimiter_1.limiter);
router.post('/notification', notification_controller_1.default.createNotify);
router.get('/notification', notification_controller_1.default.getAllNotify);
router.get('/notification/:id', notification_controller_1.default.getNotifyById);
router.get('/notification/company/:companyId', notification_controller_1.default.getNotifyByCompany);
router.get('/notification/n/:id', notification_controller_1.default.getNewNotify);
router.get('/notification/r/:id', notification_controller_1.default.getReadNotify);
router.patch('/notification/read/:id', notification_controller_1.default.markAsRead);
router.put('/notification/:id', notification_controller_1.default.updateNotify);
exports.default = router;
//# sourceMappingURL=notification.route.js.map