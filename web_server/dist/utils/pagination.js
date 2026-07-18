"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPaginationResponse = exports.getPaginationParams = void 0;
// utils/pagination.ts
const getPaginationParams = (query) => {
    const page = Math.max(1, parseInt(String(query.page || '1'), 10));
    const limit = Math.min(100, Math.max(1, parseInt(String(query.limit || '10'), 10))); // จำกัดไม่เกิน 100
    const offset = (page - 1) * limit;
    return {
        page,
        limit,
        offset,
        search: query.search?.trim(),
        sortBy: query.sortBy || 'created_at',
        sortOrder: query.sortOrder === 'asc' ? 'asc' : 'desc'
    };
};
exports.getPaginationParams = getPaginationParams;
const createPaginationResponse = (data, totalItems, params) => {
    const totalPages = Math.ceil(totalItems / params.limit);
    return {
        data,
        pagination: {
            currentPage: params.page,
            totalPages,
            totalItems,
            itemsPerPage: params.limit,
            hasNext: params.page < totalPages,
            hasPrev: params.page > 1
        }
    };
};
exports.createPaginationResponse = createPaginationResponse;
//# sourceMappingURL=pagination.js.map