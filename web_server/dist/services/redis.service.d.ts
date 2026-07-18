import { RedisClientType } from 'redis';
declare class RedisService {
    private client;
    private isConnected;
    constructor();
    connect(): Promise<void>;
    disconnect(): Promise<void>;
    set(key: string, value: string, ttlSeconds?: number): Promise<string | null>;
    get(key: string): Promise<string | null>;
    del(key: string): Promise<number>;
    delByPattern(pattern: string): Promise<number>;
    exists(key: string): Promise<boolean>;
    expire(key: string, seconds: number): Promise<boolean>;
    ttl(key: string): Promise<number>;
    isClientConnected(): boolean;
    getClient(): RedisClientType;
}
export declare const redisService: RedisService;
export default redisService;
//# sourceMappingURL=redis.service.d.ts.map