"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.role = void 0;
const sequelize_1 = require("sequelize");
class role extends sequelize_1.Model {
    role_id;
    role_name;
    description;
    created_at;
    updated_at;
    // role belongsToMany permission via role_id and permission_id
    permission_id_permissions;
    getPermission_id_permissions;
    setPermission_id_permissions;
    addPermission_id_permission;
    addPermission_id_permissions;
    createPermission_id_permission;
    removePermission_id_permission;
    removePermission_id_permissions;
    hasPermission_id_permission;
    hasPermission_id_permissions;
    countPermission_id_permissions;
    // role hasMany role_permission via role_id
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
    // role hasMany user via role_id
    users;
    getUsers;
    setUsers;
    addUser;
    addUsers;
    createUser;
    removeUser;
    removeUsers;
    hasUser;
    hasUsers;
    countUsers;
    static initModel(sequelize) {
        return role.init({
            role_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            role_name: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: false,
                unique: "role_name"
            },
            description: {
                type: sequelize_1.DataTypes.TEXT,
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
exports.role = role;
//# sourceMappingURL=role.js.map