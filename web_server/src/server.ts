import { createServer, IncomingMessage, ServerResponse } from 'http';
import { logger } from "./utils/logger";
import { Server } from 'socket.io';
import dotenv from "dotenv";
import app from "./app";
import PortService from "./services/PortService";
import redisService from './services/redis.service';
import cors from 'cors'; // Import cors middleware

dotenv.config();

class ServerApp {
    private PORT: number;
    private portService: PortService;
    private httpServer: ReturnType<typeof createServer>;
    private io: Server;
  
    constructor() {
      this.PORT = parseInt(process.env.PORT as string, 10);
      this.portService = new PortService();
      this.httpServer = createServer((req: IncomingMessage, res: ServerResponse) => app(req, res));
      this.io = new Server(this.httpServer, { cors: { origin: '*' } });
      // this.startServer();
      this.initializeServer();
    }
    private async initializeServer(): Promise<void> {
      try {
        // Initialize Redis connection
        await this.initializeRedis();
        
        // Start the HTTP server
        this.startServer();
        
        // Setup graceful shutdown
        this.setupGracefulShutdown();
        
      } catch (error) {
        logger.error('Failed to initialize server:', error);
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
    private async initializeRedis(): Promise<void> {
      try {
        logger.info('🔄 Connecting to Redis...');
        await redisService.connect();
        // await redisService.ping();
        logger.info('✅ Redis connected successfully');
      } catch (error) {
        logger.warn('⚠️ Redis connection failed - continuing without cache:', error);
        logger.warn('💡 To enable Redis: docker run -d -p 6379:6379 --name redis redis:7-alpine');
        // Don't exit - continue without Redis for development
      }
    }
    private startServer(): void {
      this.portService.findAvailablePort(this.PORT, (err: Error | null, availablePort?: number) => {
        if (err) {
          logger.error("Error finding available port:", err);
          process.exit(1);
        }
        
        app.set('port', availablePort);
        this.httpServer.listen(availablePort, () => {
          const HOST = process.env.HOST || 'localhost';
          logger.info(`🚀 Server running on: ➜ \u001b[34mhttp://${HOST}:${availablePort}\u001b[0m`);
          logger.info(`📊 Redis status: ${redisService.isClientConnected() ? '✅ Connected' : '❌ Disconnected'}`);
        });
      });
    }

    private setupGracefulShutdown(): void {
      const gracefulShutdown = async (signal: string) => {
        logger.info(`${signal} received - Starting graceful shutdown...`);
        
        try {
          // Close Redis connection
          await redisService.disconnect();
          
          // Close HTTP server
          this.httpServer.close(() => {
            logger.info('🔄 HTTP server closed');
            process.exit(0);
          });
          
          // Force close after 10 seconds
          setTimeout(() => {
            logger.error('⚠️ Forceful shutdown after timeout');
            process.exit(1);
          }, 10000);
          
        } catch (error) {
          logger.error('Error during shutdown:', error);
          process.exit(1);
        }
      };

      // Handle different termination signals
      process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
      process.on('SIGINT', () => gracefulShutdown('SIGINT'));
      
      // Handle uncaught exceptions
      process.on('uncaughtException', (error) => {
        logger.error('Uncaught Exception:', error);
        gracefulShutdown('UNCAUGHT_EXCEPTION');
      });

      process.on('unhandledRejection', (reason, promise) => {
        logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
        gracefulShutdown('UNHANDLED_REJECTION');
      });
    }
  }
  
  export default new ServerApp();
  