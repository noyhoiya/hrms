declare const _default: {
    findUserbyEmail: (email: string) => Promise<import("../models/user").user | null>;
    findUserByID: (id: number) => Promise<import("../models/user").user | null>;
    createUser: (userData: any) => Promise<import("../models/user").user>;
    findAllUsers: (searchText: string, limit: number, page: number, key: string) => Promise<{
        data: import("../models/user").user[];
        total: number;
        currentPage: number;
    }>;
    updateUser: (userId: number, userData: any) => Promise<[affectedCount: number]>;
    changeUserPassword: (userId: number, Password: string, newPassword: string) => Promise<[affectedCount: number]>;
    findUserByEmpID: (employeeId: number) => Promise<import("../models/user").user | null>;
};
export default _default;
//# sourceMappingURL=user.repo.d.ts.map