import { leave_typeCreationAttributes } from "../models/leave_type";
import { PaginationQuery } from "../interfaces/pagination";
declare class LeaveTypeService {
    create(data: leave_typeCreationAttributes): Promise<import("../models/leave_type").leave_type>;
    findAll(Options?: PaginationQuery): Promise<any>;
    findById(id: number): Promise<any>;
    update(id: number, data: Partial<leave_typeCreationAttributes>): Promise<import("../models/leave_type").leave_type | null>;
}
declare const _default: LeaveTypeService;
export default _default;
//# sourceMappingURL=leave_type.service.d.ts.map