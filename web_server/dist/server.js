"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = require("http");
const logger_1 = require("./utils/logger");
const socket_io_1 = require("socket.io");
const dotenv_1 = __importDefault(require("dotenv"));
const app_1 = __importDefault(require("./app"));
const PortService_1 = __importDefault(require("./services/PortService"));
const redis_service_1 = __importDefault(require("./services/redis.service"));
dotenv_1.default.config();
class ServerApp {
    PORT;
    portService;
    httpServer;
    io;
    constructor() {
        this.PORT = parseInt(process.env.PORT, 10);
        this.portService = new PortService_1.default();
        this.httpServer = (0, http_1.createServer)((req, res) => (0, app_1.default)(req, res));
        this.io = new socket_io_1.Server(this.httpServer, { cors: { origin: '*' } });
        // this.startServer();
        this.initializeServer();
    }
    async initializeServer() {
        try {
            // Initialize Redis connection
            await this.initializeRedis();
            // Start the HTTP server
            this.startServer();
            // Setup graceful shutdown
            this.setupGracefulShutdown();
        }
        catch (error) {
            logger_1.logger.error('Failed to initialize server:', error);
            process.exit(1);
        }
    }
    // private startServer(): void {
    //   this.portService.findAvailablePort(this.PORT, (err: Error | null, availablePort?: number) => {
    //     if (err) {
    //       console.error("Error finding available port:", err);
    //       process.exit(1);
    //     }
    //     app.set('port', availablePort);
    //     this.httpServer.listen(availablePort, () => {
    //       const HOST = process.env.HOST || 'localhost';
    //       logger.info(`Running on : ➜  \u001b[34mhttp://${HOST}:${availablePort}\u001b[0m`);
    //     });
    //   });
    // }
    async initializeRedis() {
        try {
            logger_1.logger.info('🔄 Connecting to Redis...');
            await redis_service_1.default.connect();
            // await redisService.ping();
            logger_1.logger.info('✅ Redis connected successfully');
        }
        catch (error) {
            logger_1.logger.warn('⚠️ Redis connection failed - continuing without cache:', error);
            logger_1.logger.warn('💡 To enable Redis: docker run -d -p 6379:6379 --name redis redis:7-alpine');
            // Don't exit - continue without Redis for development
        }
    }
    startServer() {
        this.portService.findAvailablePort(this.PORT, (err, availablePort) => {
            if (err) {
                logger_1.logger.error("Error finding available port:", err);
                process.exit(1);
            }
            app_1.default.set('port', availablePort);
            this.httpServer.listen(availablePort, () => {
                const HOST = process.env.HOST || 'localhost';
                logger_1.logger.info(`🚀 Server running on: ➜ \u001b[34mhttp://${HOST}:${availablePort}\u001b[0m`);
                logger_1.logger.info(`📊 Redis status: ${redis_service_1.default.isClientConnected() ? '✅ Connected' : '❌ Disconnected'}`);
            });
        });
    }
    setupGracefulShutdown() {
        const gracefulShutdown = async (signal) => {
            logger_1.logger.info(`${signal} received - Starting graceful shutdown...`);
            try {
                // Close Redis connection
                await redis_service_1.default.disconnect();
                // Close HTTP server
                this.httpServer.close(() => {
                    logger_1.logger.info('🔄 HTTP server closed');
                    process.exit(0);
                });
                // Force close after 10 seconds
                setTimeout(() => {
                    logger_1.logger.error('⚠️ Forceful shutdown after timeout');
                    process.exit(1);
                }, 10000);
            }
            catch (error) {
                logger_1.logger.error('Error during shutdown:', error);
                process.exit(1);
            }
        };
        // Handle different termination signals
        process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
        process.on('SIGINT', () => gracefulShutdown('SIGINT'));
        // Handle uncaught exceptions
        process.on('uncaughtException', (error) => {
            logger_1.logger.error('Uncaught Exception:', error);
            gracefulShutdown('UNCAUGHT_EXCEPTION');
        });
        process.on('unhandledRejection', (reason, promise) => {
            logger_1.logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
            gracefulShutdown('UNHANDLED_REJECTION');
        });
    }
}
exports.default = new ServerApp();
//# sourceMappingURL=server.js.map