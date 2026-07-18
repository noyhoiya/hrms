import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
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

export class role_permission extends Model<role_permissionAttributes, role_permissionCreationAttributes> implements role_permissionAttributes {
  role_id!: number;
  permission_id!: number;
  created_at?: Date;

  // role_permission belongsTo permission via permission_id
  permission!: permission;
  getPermission!: Sequelize.BelongsToGetAssociationMixin<permission>;
  setPermission!: Sequelize.BelongsToSetAssociationMixin<permission, permissionId>;
  createPermission!: Sequelize.BelongsToCreateAssociationMixin<permission>;
  // role_permission belongsTo role via role_id
  role!: role;
  getRole!: Sequelize.BelongsToGetAssociationMixin<role>;
  setRole!: Sequelize.BelongsToSetAssociationMixin<role, roleId>;
  createRole!: Sequelize.BelongsToCreateAssociationMixin<role>;

  static initModel(sequelize: Sequelize.Sequelize): typeof role_permission {
    return role_permission.init({
    role_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'role',
        key: 'role_id'
      }
    },
    permission_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'permission',
        key: 'permission_id'
      }
    }
  }, {
    sequelize,
    tableName: 'role_permission',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "role_id" },
          { name: "permission_id" },
        ]
      },
      {
        name: "permission_id",
        using: "BTREE",
        fields: [
          { name: "permission_id" },
        ]
      },
    ]
  });
  }
}
