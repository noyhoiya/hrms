import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { permission, permissionId } from './permission';
import type { role, roleId } from './role';
export interface role_permissionAttributes {
    role_id: number;
    permission_id: number;
    created_at?: Date;
}
export type role_permissionPk = "role_id" | "permission_id";
export type role_permissionId = role_permission[role_permissionPk];
export type role_permissionOptionalAttributes = "created_at";
export type role_permissionCreationAttributes = Optional<role_permissionAttributes, role_permissionOptionalAttributes>;
export declare class role_permission extends Model<role_permissionAttributes, role_permissionCreationAttributes> implements role_permissionAttributes {
    role_id: number;
    permission_id: number;
    created_at?: Date;
    permission: permission;
    getPermission: Sequelize.BelongsToGetAssociationMixin<permission>;
    setPermission: Sequelize.BelongsToSetAssociationMixin<permission, permissionId>;
    createPermission: Sequelize.BelongsToCreateAssociationMixin<permission>;
    role: role;
    getRole: Sequelize.BelongsToGetAssociationMixin<role>;
    setRole: Sequelize.BelongsToSetAssociationMixin<role, roleId>;
    createRole: Sequelize.BelongsToCreateAssociationMixin<role>;
    static initModel(sequelize: Sequelize.Sequelize): typeof role_permission;
}
//# sourceMappingURL=role_permission.d.ts.map