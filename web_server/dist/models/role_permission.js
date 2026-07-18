"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.role_permission = void 0;
const sequelize_1 = require("sequelize");
class role_permission extends sequelize_1.Model {
    role_id;
    permission_id;
    created_at;
    // role_permission belongsTo permission via permission_id
    permission;
    getPermission;
    setPermission;
    createPermission;
    // role_permission belongsTo role via role_id
    role;
    getRole;
    setRole;
    createRole;
    static initModel(sequelize) {
        return role_permission.init({
            role_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true,
                references: {
                    model: 'role',
                    key: 'role_id'
                }
            },
            permission_id: {
                type: sequelize_1.DataTypes.INTEGER,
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
exports.role_permission = role_permission;
//# sourceMappingURL=role_permission.js.map