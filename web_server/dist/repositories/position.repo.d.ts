import { IPositions } from '../interfaces/position';
export declare class PositionRepository {
    createPosition(positionData: IPositions): Promise<import("../models/position").position>;
    findPositionById(positionId: number): Promise<import("../models/position").position | null>;
    findAllPositions(searchText?: string, limit?: number, page?: number, year?: number, companyId?: number, departmentId?: number, getAllData?: boolean): Promise<{
        data: import("../models/position").position[];
        total: number;
        currentPage: number | null;
        totalPages: number | null;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    }>;
    updatePosition(positionId: number, positionData: IPositions): Promise<[affectedCount: number]>;
    deletePosition(positionId: number): Promise<[affectedCount: number]>;
}
export declare const positionRepo: PositionRepository;
//# sourceMappingURL=position.repo.d.ts.map