"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.performance_criteria = void 0;
const sequelize_1 = require("sequelize");
class performance_criteria extends sequelize_1.Model {
    criteria_id;
    form_id;
    criteria_name;
    description;
    weight;
    created_at;
    updated_at;
    // performance_criteria hasMany performance_review_detail via criteria_id
    performance_review_details;
    getPerformance_review_details;
    setPerformance_review_details;
    addPerformance_review_detail;
    addPerformance_review_details;
    createPerformance_review_detail;
    removePerformance_review_detail;
    removePerformance_review_details;
    hasPerformance_review_detail;
    hasPerformance_review_details;
    countPerformance_review_details;
    // performance_criteria belongsTo performance_form via form_id
    form;
    getForm;
    setForm;
    createForm;
    static initModel(sequelize) {
        return performance_criteria.init({
            criteria_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            form_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'performance_form',
                    key: 'form_id'
                }
            },
            criteria_name: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false
            },
            description: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            weight: {
                type: sequelize_1.DataTypes.DECIMAL(5, 2),
                allowNull: true,
                defaultValue: 1.00
            }
        }, {
            sequelize,
            tableName: 'performance_criteria',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "criteria_id" },
                    ]
                },
                {
                    name: "form_id",
                    using: "BTREE",
                    fields: [
                        { name: "form_id" },
                    ]
                },
            ]
        });
    }
}
exports.performance_criteria = performance_criteria;
//# sourceMappingURL=performance_criteria.js.map