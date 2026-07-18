"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.performance_form = void 0;
const sequelize_1 = require("sequelize");
class performance_form extends sequelize_1.Model {
    form_id;
    form_name;
    description;
    is_active;
    created_at;
    updated_at;
    // performance_form hasMany performance_criteria via form_id
    performance_criteria;
    getPerformance_criteria;
    setPerformance_criteria;
    addPerformance_criterium;
    addPerformance_criteria;
    createPerformance_criterium;
    removePerformance_criterium;
    removePerformance_criteria;
    hasPerformance_criterium;
    hasPerformance_criteria;
    countPerformance_criteria;
    // performance_form hasMany performance_review via form_id
    performance_reviews;
    getPerformance_reviews;
    setPerformance_reviews;
    addPerformance_review;
    addPerformance_reviews;
    createPerformance_review;
    removePerformance_review;
    removePerformance_reviews;
    hasPerformance_review;
    hasPerformance_reviews;
    countPerformance_reviews;
    static initModel(sequelize) {
        return performance_form.init({
            form_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            form_name: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false
            },
            description: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            is_active: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 1
            }
        }, {
            sequelize,
            tableName: 'performance_form',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "form_id" },
                    ]
                },
            ]
        });
    }
}
exports.performance_form = performance_form;
//# sourceMappingURL=performance_form.js.map