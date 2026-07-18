"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.performance_review_detail = void 0;
const sequelize_1 = require("sequelize");
class performance_review_detail extends sequelize_1.Model {
    detail_id;
    review_id;
    criteria_id;
    rating;
    comments;
    created_at;
    // performance_review_detail belongsTo performance_criteria via criteria_id
    criterion;
    getCriterion;
    setCriterion;
    createCriterion;
    // performance_review_detail belongsTo performance_review via review_id
    review;
    getReview;
    setReview;
    createReview;
    static initModel(sequelize) {
        return performance_review_detail.init({
            detail_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            review_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'performance_review',
                    key: 'review_id'
                }
            },
            criteria_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'performance_criteria',
                    key: 'criteria_id'
                }
            },
            rating: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true
            },
            comments: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            }
        }, {
            sequelize,
            tableName: 'performance_review_detail',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "detail_id" },
                    ]
                },
                {
                    name: "review_id",
                    using: "BTREE",
                    fields: [
                        { name: "review_id" },
                    ]
                },
                {
                    name: "criteria_id",
                    using: "BTREE",
                    fields: [
                        { name: "criteria_id" },
                    ]
                },
            ]
        });
    }
}
exports.performance_review_detail = performance_review_detail;
//# sourceMappingURL=performance_review_detail.js.map