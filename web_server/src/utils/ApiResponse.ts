// ===================================
// utils/ApiResponse.ts
// ===================================
export class ApiResponse {
    static success(message: string, data?: any, meta?: any) {
        return {
            success: true,
            message,
            data,
            meta,
            timestamp: new Date().toISOString()
        };
    }

    static error(message: string, errors?: any, statusCode?: number) {
        return {
            success: false,
            message,
            errors,
            statusCode,
            timestamp: new Date().toISOString()
        };
    }

    static paginated(message: string, data: any, pagination: any) {
        return {
            success: true,
            message,
            data,
            pagination,
            timestamp: new Date().toISOString()
        };
    }
}