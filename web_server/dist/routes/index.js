"use strict";
// index
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_route_1 = __importDefault(require("./user.route"));
const employee_route_1 = __importDefault(require("./employee.route"));
const leave_application_route_1 = __importDefault(require("./leave_application.route"));
const leave_approver_route_1 = __importDefault(require("./leave_approver.route"));
const position_route_1 = __importDefault(require("./position.route"));
const department_route_1 = __importDefault(require("./department.route"));
const auth_route_1 = __importDefault(require("./auth.route"));
const leave_type_route_1 = __importDefault(require("./leave_type.route"));
const attendance_record_route_1 = __importDefault(require("./attendance_record.route"));
const attendance_config_route_1 = __importDefault(require("./attendance_config.route"));
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
router.use(auth_route_1.default);
router.use(user_route_1.default);
// router.use('/employees', Employee);
router.use(employee_route_1.default);
router.use(position_route_1.default);
router.use(department_route_1.default);
router.use(leave_type_route_1.default);
router.use(leave_application_route_1.default);
router.use(leave_approver_route_1.default);
router.use(attendance_record_route_1.default);
router.use(attendance_config_route_1.default);
exports.default = router;
//# sourceMappingURL=index.js.map