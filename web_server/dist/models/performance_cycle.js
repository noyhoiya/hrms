"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.performance_cycle = void 0;
const sequelize_1 = require("sequelize");
class performance_cycle extends sequelize_1.Model {
    cycle_id;
    cycle_name;
    start_date;
    end_date;
    status;
    created_at;
    updated_at;
    // performance_cycle hasMany performance_review via cycle_id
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
        return performance_cycle.init({
            cycle_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            cycle_name: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false
            },
            start_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            end_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            status: {
                type: sequelize_1.DataTypes.ENUM('Draft', 'Active', 'Completed', 'Cancelled'),
                allowNull: true,
                defaultValue: "Draft"
            }
        }, {
            sequelize,
            tableName: 'performance_cycle',
            timestamps: true,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "cycle_id" },
                    ]
                },
            ]
        });
    }
}
exports.performance_cycle = performance_cycle;
//# sourceMappingURL=performance_cycle.js.map