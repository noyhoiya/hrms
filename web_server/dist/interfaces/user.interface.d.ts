import { Tokens } from './token.interface';
export interface User {
    user_id: number;
    employee_id: number | null;
    username: string;
    email: string;
    password_hash: string;
    role_id: number;
    is_active: boolean;
    created_at: Date;
    updated_at: Date;
}
export interface UserWithTokens extends User {
    tokens: Tokens;
}
//# sourceMappingURL=user.interface.d.ts.map