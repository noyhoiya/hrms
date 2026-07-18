import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { user, userId } from './user';
export interface refresh_tokenAttributes {
    token_id: number;
    user_id: number;
    token: string;
    expires_at: Date;
    created_at?: Date;
    revoked?: number;
    ip_address?: string;
    user_agent?: string;
}
export type refresh_tokenPk = "token_id";
export type refresh_tokenId = refresh_token[refresh_tokenPk];
export type refresh_tokenOptionalAttributes = "token_id" | "created_at" | "revoked" | "ip_address" | "user_agent";
export type refresh_tokenCreationAttributes = Optional<refresh_tokenAttributes, refresh_tokenOptionalAttributes>;
export declare class refresh_token extends Model<refresh_tokenAttributes, refresh_tokenCreationAttributes> implements refresh_tokenAttributes {
    token_id: number;
    user_id: number;
    token: string;
    expires_at: Date;
    created_at?: Date;
    revoked?: number;
    ip_address?: string;
    user_agent?: string;
    user: user;
    getUser: Sequelize.BelongsToGetAssociationMixin<user>;
    setUser: Sequelize.BelongsToSetAssociationMixin<user, userId>;
    createUser: Sequelize.BelongsToCreateAssociationMixin<user>;
    static initModel(sequelize: Sequelize.Sequelize): typeof refresh_token;
}
//# sourceMappingURL=refresh_token.d.ts.map