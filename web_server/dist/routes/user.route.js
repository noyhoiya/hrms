"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = __importDefault(require("../controllers/user.controller"));
const oauth_middleware_1 = __importDefault(require("../middlewares/oauth.middleware"));
const router = (0, express_1.Router)();
// router.use('/user', auth.protect);
router.post('/user', oauth_middleware_1.default.protect, user_controller_1.default.createUser);
router.get('/user', user_controller_1.default.getUsers);
router.get('/user/me', oauth_middleware_1.default.protect, user_controller_1.default.getMe);
router.get('/user/:id', user_controller_1.default.getUserById);
router.get('/user/employee/:id', user_controller_1.default.getUserByEmpId);
router.put('/user/change-password', oauth_middleware_1.default.protect, user_controller_1.default.changePassword);
router.put('/user/:id', user_controller_1.default.updateUser);
exports.default = router;
//# sourceMappingURL=user.route.js.map