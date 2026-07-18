"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiResponse = void 0;
// ===================================
// utils/ApiResponse.ts
// ===================================
class ApiResponse {
    static success(message, data, meta) {
        return {
            success: true,
            message,
            data,
            meta,
            timestamp: new Date().toISOString()
        };
    }
    static error(message, errors, statusCode) {
        return {
            success: false,
            message,
            errors,
            statusCode,
            timestamp: new Date().toISOString()
        };
    }
    static paginated(message, data, pagination) {
        return {
            success: true,
            message,
            data,
            pagination,
            timestamp: new Date().toISOString()
        };
    }
}
exports.ApiResponse = ApiResponse;
//# sourceMappingURL=ApiResponse.js.map