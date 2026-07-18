import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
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

export class refresh_token extends Model<refresh_tokenAttributes, refresh_tokenCreationAttributes> implements refresh_tokenAttributes {
  token_id!: number;
  user_id!: number;
  token!: string;
  expires_at!: Date;
  created_at?: Date;
  revoked?: number;
  ip_address?: string;
  user_agent?: string;

  // refresh_token belongsTo user via user_id
  user!: user;
  getUser!: Sequelize.BelongsToGetAssociationMixin<user>;
  setUser!: Sequelize.BelongsToSetAssociationMixin<user, userId>;
  createUser!: Sequelize.BelongsToCreateAssociationMixin<user>;

  static initModel(sequelize: Sequelize.Sequelize): typeof refresh_token {
    return refresh_token.init({
    token_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'user',
        key: 'user_id'
      }
    },
    token: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: "token"
    },
    expires_at: {
      type: DataTypes.DATE,
      allowNull: false
    },
    revoked: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 0
    },
    ip_address: {
      type: DataTypes.STRING(45),
      allowNull: true
    },
    user_agent: {
      type: DataTypes.TEXT,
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
