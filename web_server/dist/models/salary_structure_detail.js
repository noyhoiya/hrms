"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.salary_structure_detail = void 0;
const sequelize_1 = require("sequelize");
class salary_structure_detail extends sequelize_1.Model {
    detail_id;
    structure_id;
    component_id;
    calculation_type;
    value;
    is_taxable;
    is_deduction;
    created_at;
    updated_at;
    // salary_structure_detail belongsTo salary_component via component_id
    component;
    getComponent;
    setComponent;
    createComponent;
    // salary_structure_detail belongsTo salary_structure via structure_id
    structure;
    getStructure;
    setStructure;
    createStructure;
    static initModel(sequelize) {
        return salary_structure_detail.init({
            detail_id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            structure_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'salary_structure',
                    key: 'structure_id'
                }
            },
            component_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'salary_component',
                    key: 'component_id'
                }
            },
            calculation_type: {
                type: sequelize_1.DataTypes.ENUM('Fixed', 'Percentage', 'Formula'),
                allowNull: false
            },
            value: {
                type: sequelize_1.DataTypes.DECIMAL(12, 2),
                allowNull: false
            },
            is_taxable: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 1
            },
            is_deduction: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 0
            }
        }, {
            sequelize,
            tableName: 'salary_structure_detail',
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
                    name: "structure_id",
                    using: "BTREE",
                    fields: [
                        { name: "structure_id" },
                    ]
                },
                {
                    name: "component_id",
                    using: "BTREE",
                    fields: [
                        { name: "component_id" },
                    ]
                },
            ]
        });
    }
}
exports.salary_structure_detail = salary_structure_detail;
//# sourceMappingURL=salary_structure_detail.js.map