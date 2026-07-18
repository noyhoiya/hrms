"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.refresh_token = void 0;
const sequelize_1 = require("sequelize");
class refresh_token extends sequelize_1.Model {
    token_id;
    user_id;
    token;
    expires_at;
    created_at;
    revoked;
    ip_address;
    user_agent;
    // refresh_token belongsTo user via user_id
    user;
    getUser;
    setUser;
    createUser;
    static initModel(sequelize) {
        return refresh_token.init({
            token_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            user_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'user',
                    key: 'user_id'
                }
            },
            token: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: false,
                unique: "token"
            },
            expires_at: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false
            },
            revoked: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 0
            },
            ip_address: {
                type: sequelize_1.DataTypes.STRING(45),
                allowNull: true
            },
            user_agent: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            }
        }, {
            sequelize,
            tableName: 'refresh_token',
            timestamps: true,
            freezeTableName: true,
            underscored: true,
            createdAt: 'created_at',
            updatedAt: false,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "token_id" },
                    ]
                },
                {
                    name: "token",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "token" },
                    ]
                },
                {
                    name: "refresh_tokens_user_FK",
                    using: "BTREE",
                    fields: [
                        { name: "user_id" },
                    ]
                },
            ]
        });
    }
}
exports.refresh_token = refresh_token;
//# sourceMappingURL=refresh_token.js.map