import { PaginationQuery, PaginationParams, PaginationResponse } from '../interfaces/pagination';
export declare const getPaginationParams: (query: PaginationQuery) => PaginationParams;
export declare const createPaginationResponse: <T>(data: T[], totalItems: number, params: PaginationParams) => PaginationResponse<T>;
//# sourceMappingURL=pagination.d.ts.map