import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { permission, permissionId } from './permission';
import type { role_permission, role_permissionId } from './role_permission';
import type { user, userId } from './user';

export interface roleAttributes {
  role_id: number;
  role_name: string;
  description?: string;
  created_at?: Date;
  updated_at?: Date;
}

export type rolePk = "role_id";
export type roleId = role[rolePk];
export type roleOptionalAttributes = "role_id" | "description" | "created_at" | "updated_at";
export type roleCreationAttributes = Optional<roleAttributes, roleOptionalAttributes>;

export class role extends Model<roleAttributes, roleCreationAttributes> implements roleAttributes {
  role_id!: number;
  role_name!: string;
  description?: string;
  created_at?: Date;
  updated_at?: Date;

  // role belongsToMany permission via role_id and permission_id
  permission_id_permissions!: permission[];
  getPermission_id_permissions!: Sequelize.BelongsToManyGetAssociationsMixin<permission>;
  setPermission_id_permissions!: Sequelize.BelongsToManySetAssociationsMixin<permission, permissionId>;
  addPermission_id_permission!: Sequelize.BelongsToManyAddAssociationMixin<permission, permissionId>;
  addPermission_id_permissions!: Sequelize.BelongsToManyAddAssociationsMixin<permission, permissionId>;
  createPermission_id_permission!: Sequelize.BelongsToManyCreateAssociationMixin<permission>;
  removePermission_id_permission!: Sequelize.BelongsToManyRemoveAssociationMixin<permission, permissionId>;
  removePermission_id_permissions!: Sequelize.BelongsToManyRemoveAssociationsMixin<permission, permissionId>;
  hasPermission_id_permission!: Sequelize.BelongsToManyHasAssociationMixin<permission, permissionId>;
  hasPermission_id_permissions!: Sequelize.BelongsToManyHasAssociationsMixin<permission, permissionId>;
  countPermission_id_permissions!: Sequelize.BelongsToManyCountAssociationsMixin;
  // role hasMany role_permission via role_id
  role_permissions!: role_permission[];
  getRole_permissions!: Sequelize.HasManyGetAssociationsMixin<role_permission>;
  setRole_permissions!: Sequelize.HasManySetAssociationsMixin<role_permission, role_permissionId>;
  addRole_permission!: Sequelize.HasManyAddAssociationMixin<role_permission, role_permissionId>;
  addRole_permissions!: Sequelize.HasManyAddAssociationsMixin<role_permission, role_permissionId>;
  createRole_permission!: Sequelize.HasManyCreateAssociationMixin<role_permission>;
  removeRole_permission!: Sequelize.HasManyRemoveAssociationMixin<role_permission, role_permissionId>;
  removeRole_permissions!: Sequelize.HasManyRemoveAssociationsMixin<role_permission, role_permissionId>;
  hasRole_permission!: Sequelize.HasManyHasAssociationMixin<role_permission, role_permissionId>;
  hasRole_permissions!: Sequelize.HasManyHasAssociationsMixin<role_permission, role_permissionId>;
  countRole_permissions!: Sequelize.HasManyCountAssociationsMixin;
  // role hasMany user via role_id
  users!: user[];
  getUsers!: Sequelize.HasManyGetAssociationsMixin<user>;
  setUsers!: Sequelize.HasManySetAssociationsMixin<user, userId>;
  addUser!: Sequelize.HasManyAddAssociationMixin<user, userId>;
  addUsers!: Sequelize.HasManyAddAssociationsMixin<user, userId>;
  createUser!: Sequelize.HasManyCreateAssociationMixin<user>;
  removeUser!: Sequelize.HasManyRemoveAssociationMixin<user, userId>;
  removeUsers!: Sequelize.HasManyRemoveAssociationsMixin<user, userId>;
  hasUser!: Sequelize.HasManyHasAssociationMixin<user, userId>;
  hasUsers!: Sequelize.HasManyHasAssociationsMixin<user, userId>;
  countUsers!: Sequelize.HasManyCountAssociationsMixin;

  static initModel(sequelize: Sequelize.Sequelize): typeof role {
    return role.init({
    role_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    role_name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: "role_name"
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'role',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "role_id" },
        ]
      },
      {
        name: "role_name",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "role_name" },
        ]
      },
    ]
  });
  }
}
