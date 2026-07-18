"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.performance_review = void 0;
const sequelize_1 = require("sequelize");
class performance_review extends sequelize_1.Model {
    review_id;
    cycle_id;
    employee_id;
    reviewer_id;
    form_id;
    review_date;
    overall_rating;
    comments;
    status;
    created_at;
    updated_at;
    // performance_review belongsTo employee via employee_id
    employee;
    getEmployee;
    setEmployee;
    createEmployee;
    // performance_review belongsTo employee via reviewer_id
    reviewer;
    getReviewer;
    setReviewer;
    createReviewer;
    // performance_review belongsTo performance_cycle via cycle_id
    cycle;
    getCycle;
    setCycle;
    createCycle;
    // performance_review belongsTo performance_form via form_id
    form;
    getForm;
    setForm;
    createForm;
    // performance_review hasMany performance_review_detail via review_id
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
    static initModel(sequelize) {
        return performance_review.init({
            review_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            cycle_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'performance_cycle',
                    key: 'cycle_id'
                }
            },
            employee_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'employee',
                    key: 'employee_id'
                }
            },
            reviewer_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'employee',
                    key: 'employee_id'
                }
            },
            form_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'performance_form',
                    key: 'form_id'
                }
            },
            review_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: true
            },
            overall_rating: {
                type: sequelize_1.DataTypes.DECIMAL(3, 1),
                allowNull: true
            },
            comments: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            status: {
                type: sequelize_1.DataTypes.ENUM('Draft', 'Completed', 'Cancelled'),
                allowNull: true,
                defaultValue: "Draft"
            }
        }, {
            sequelize,
            tableName: 'performance_review',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "review_id" },
                    ]
                },
                {
                    name: "cycle_id",
                    using: "BTREE",
                    fields: [
                        { name: "cycle_id" },
                    ]
                },
                {
                    name: "employee_id",
                    using: "BTREE",
                    fields: [
                        { name: "employee_id" },
                    ]
                },
                {
                    name: "reviewer_id",
                    using: "BTREE",
                    fields: [
                        { name: "reviewer_id" },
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
exports.performance_review = performance_review;
//# sourceMappingURL=performance_review.js.map