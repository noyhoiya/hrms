import { Sequelize } from 'sequelize';
interface IDbConfig {
    database: string;
    username: string;
    password: string;
    host: string;
    port: number;
    dialect: 'mysql';
    pool?: {
        max: number;
        min: number;
        acquire: number;
        idle: number;
    };
    timezone?: string;
    logging?: boolean | ((sql: string, timing?: number) => void);
}
declare const dbConfig: IDbConfig;
declare const sequelize: Sequelize;
export declare const testConnection: () => Promise<void>;
export default sequelize;
export { sequelize, dbConfig };
//# sourceMappingURL=db.config.d.ts.map