"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.permission = void 0;
const sequelize_1 = require("sequelize");
class permission extends sequelize_1.Model {
    permission_id;
    permission_name;
    description;
    created_at;
    updated_at;
    // permission belongsToMany role via permission_id and role_id
    role_id_roles;
    getRole_id_roles;
    setRole_id_roles;
    addRole_id_role;
    addRole_id_roles;
    createRole_id_role;
    removeRole_id_role;
    removeRole_id_roles;
    hasRole_id_role;
    hasRole_id_roles;
    countRole_id_roles;
    // permission hasMany role_permission via permission_id
    role_permissions;
    getRole_permissions;
    setRole_permissions;
    addRole_permission;
    addRole_permissions;
    createRole_permission;
    removeRole_permission;
    removeRole_permissions;
    hasRole_permission;
    hasRole_permissions;
    countRole_permissions;
    static initModel(sequelize) {
        return permission.init({
            permission_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            permission_name: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false,
                unique: "permission_name"
            },
            description: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            }
        }, {
            sequelize,
            tableName: 'permission',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "permission_id" },
                    ]
                },
                {
                    name: "permission_name",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "permission_name" },
                    ]
                },
            ]
        });
    }
}
exports.permission = permission;
//# sourceMappingURL=permission.js.map