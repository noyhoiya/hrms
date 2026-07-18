import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { leave_application, leave_applicationId } from './leave_application';
import type { leave_approver, leave_approverId } from './leave_approver';

export interface leave_application_approverAttributes {
  id: number;
  application_id: number;
  approver_id: number;
  approver_order: number;
  status?: 'Pending' | 'Approved' | 'Rejected';
  action_at?: Date;
  rejection_reason?: string;
  created_at?: Date;
  updated_at?: Date;
}

export type leave_application_approverPk = "id";
export type leave_application_approverId = leave_application_approver[leave_application_approverPk];
export type leave_application_approverOptionalAttributes = "id" | "status" | "action_at" | "rejection_reason" | "created_at" | "updated_at";
export type leave_application_approverCreationAttributes = Optional<leave_application_approverAttributes, leave_application_approverOptionalAttributes>;

export class leave_application_approver extends Model<leave_application_approverAttributes, leave_application_approverCreationAttributes> implements leave_application_approverAttributes {
  id!: number;
  application_id!: number;
  approver_id!: number;
  approver_order!: number;
  status?: 'Pending' | 'Approved' | 'Rejected';
  action_at?: Date;
  rejection_reason?: string;
  created_at?: Date;
  updated_at?: Date;

  // leave_application_approver belongsTo leave_application via application_id
  application!: leave_application;
  getApplication!: Sequelize.BelongsToGetAssociationMixin<leave_application>;
  setApplication!: Sequelize.BelongsToSetAssociationMixin<leave_application, leave_applicationId>;
  createApplication!: Sequelize.BelongsToCreateAssociationMixin<leave_application>;
  // leave_application_approver belongsTo leave_approver via approver_id
  approver!: leave_approver;
  getApprover!: Sequelize.BelongsToGetAssociationMixin<leave_approver>;
  setApprover!: Sequelize.BelongsToSetAssociationMixin<leave_approver, leave_approverId>;
  createApprover!: Sequelize.BelongsToCreateAssociationMixin<leave_approver>;

  static initModel(sequelize: Sequelize.Sequelize): typeof leave_application_approver {
    return leave_application_approver.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    application_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'leave_application',
        key: 'application_id'
      }
    },
    approver_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'leave_approver',
        key: 'approver_id'
      }
    },
    approver_order: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('Pending','Approved','Rejected'),
      allowNull: true,
      defaultValue: "Pending"
    },
    action_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    rejection_reason: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'leave_application_approver',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "application_id",
        using: "BTREE",
        fields: [
          { name: "application_id" },
        ]
      },
      {
        name: "approver_id",
        using: "BTREE",
        fields: [
          { name: "approver_id" },
        ]
      },
    ]
  });
  }
}
