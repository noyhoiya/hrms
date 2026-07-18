export declare class ApiResponse {
    static success(message: string, data?: any, meta?: any): {
        success: boolean;
        message: string;
        data: any;
        meta: any;
        timestamp: string;
    };
    static error(message: string, errors?: any, statusCode?: number): {
        success: boolean;
        message: string;
        errors: any;
        statusCode: number | undefined;
        timestamp: string;
    };
    static paginated(message: string, data: any, pagination: any): {
        success: boolean;
        message: string;
        data: any;
        pagination: any;
        timestamp: string;
    };
}
//# sourceMappingURL=ApiResponse.d.ts.map