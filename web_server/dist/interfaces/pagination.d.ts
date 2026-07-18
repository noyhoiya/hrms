export interface PaginationQuery {
    page?: number;
    limit?: number | undefined;
    year?: number;
    employeeId?: number;
    applicationId?: number;
    companyId?: number;
    getAllData?: boolean;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}
export interface PaginationResponse<T> {
    data: T[];
    pagination: {
        currentPage: number;
        totalPages: number;
        totalItems: number;
        itemsPerPage: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
}
export interface PaginationParams {
    page: number;
    limit: number;
    offset: number;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}
//# sourceMappingURL=pagination.d.ts.map