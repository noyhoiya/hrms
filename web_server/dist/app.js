"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// import { defaultOptions } from './../node_modules/yaml/index.d';
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const dotenv_1 = __importDefault(require("dotenv"));
const fs_1 = require("fs");
const path_1 = __importDefault(require("path"));
const db_config_1 = require("./config/db.config");
const helmet_1 = __importDefault(require("helmet"));
const rateLimiter_1 = require("./middlewares/rateLimiter");
const redis_service_1 = __importDefault(require("./services/redis.service"));
dotenv_1.default.config();
// import authRoutes from './routes/auth.route';
// import employeeRoutes from './routes/employee.route';
// import userRoutes from './routes/user.route';
//  import indexRoutes from './routes/index.route';
// Placeholder for JWT authentication middleware
const authenticateJWT = (req, res, next) => {
    // In a real application, this would verify the JWT token
    // For now, it just calls next()
    next();
};
class App {
    app;
    corsOptions = {
        origin: ["http://localhost:5173", "http://localhost:3000"], // Replace with your allowed origins
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
        allowedHeaders: ["Content-Type", "Authorization", "x-refresh-token"],
        credentials: true,
    };
    constructor() {
        this.app = (0, express_1.default)();
        this.middleware();
        this.routes();
    }
    middleware() {
        this.app.set('trust proxy', 1); // ✅ Fix express-rate-limit warning
        this.app.use(this.requestLogger);
        this.app.use((0, cors_1.default)(this.corsOptions));
        this.app.use(express_1.default.json({ limit: "50mb" }));
        this.app.use(express_1.default.urlencoded({ extended: true }));
        this.app.use((0, cookie_parser_1.default)());
        // this.app.use(bodyParser.json({ limit: '50mb' }));
        this.app.use((0, helmet_1.default)({
            //contentSecurityPolicy: false,
            crossOriginEmbedderPolicy: false,
            crossOriginResourcePolicy: false,
        }));
        this.app.use(rateLimiter_1.limiter);
    }
    requestLogger(req, res, next) {
        const ip = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || req.connection?.remoteAddress;
        const path = req.originalUrl || req.url;
        console.log(`Incoming request from IP: \x1b[35m%s\x1b[0m \x1b[36m%s\x1b[0m`, `${ip}`, `${path}`);
        next();
    }
    routes() {
        // Mount index route
        //  this.app.use('/api', indexRoutes);
        // // Mount authentication routes
        // this.app.use('/api/auth', authRoutes);
        // // Mount employee and user routes with JWT authentication placeholder
        // this.app.use('/api/employees', authenticateJWT, employeeRoutes);
        // this.app.use('/api/users', authenticateJWT, userRoutes);
        // Health check routes
        this.app.get('/api/health', async (req, res) => {
            try {
                // Check database connection
                await db_config_1.sequelize.authenticate();
                // Check Redis connection
                let redisStatus = 'disconnected';
                try {
                    if (redis_service_1.default.isClientConnected()) {
                        // await redisService.ping();
                        redisStatus = 'connected';
                    }
                }
                catch (error) {
                    redisStatus = 'error';
                }
                res.status(200).json({
                    status: 'OK',
                    timestamp: new Date().toISOString(),
                    services: {
                        database: 'connected',
                        redis: redisStatus
                    }
                });
            }
            catch (error) {
                res.status(500).json({
                    status: 'ERROR',
                    timestamp: new Date().toISOString(),
                    error: error instanceof Error ? error.message : 'Unknown error'
                });
            }
        });
        // Redis test routes (for development/testing)
        this.app.get('/api/redis/test', async (req, res) => {
            try {
                const testKey = 'test:connection';
                const testValue = 'Redis is working!';
                // Test set
                await redis_service_1.default.set(testKey, testValue, 60); // 60 seconds TTL
                // Test get
                const retrievedValue = await redis_service_1.default.get(testKey);
                res.json({
                    success: true,
                    message: 'Redis test completed',
                    data: {
                        set: testValue,
                        get: retrievedValue,
                        match: testValue === retrievedValue
                    }
                });
            }
            catch (error) {
                res.status(500).json({
                    success: false,
                    message: 'Redis test failed',
                    error: error instanceof Error ? error.message : 'Unknown error'
                });
            }
        });
        const routesPath = path_1.default.join(__dirname, "./routes");
        (0, fs_1.readdirSync)(routesPath).forEach((file) => {
            // if (file.endsWith(".ts") || file.endsWith(".js")) {
            const isTypeScriptFile = file.endsWith(".ts") && !file.endsWith(".d.ts");
            const isJavaScriptFile = file.endsWith(".js") && !file.includes(".d.ts");
            if (isJavaScriptFile || isTypeScriptFile) {
                try {
                    const route = require(path_1.default.join(routesPath, file)).default;
                    this.app.use('/api', route);
                }
                catch (err) {
                    console.error(`❌ Failed to load route file: ${file}`, err);
                }
            }
        });
        // Default API route
        this.app.get('/api', (req, res) => {
            res.json({
                message: 'Welcome to the API',
                version: '1.0.0',
                endpoints: {
                    health: '/api/health',
                    redisTest: '/api/redis/test'
                }
            });
        });
        // // 404 handler
        // this.app.use('*', (req: Request, res: Response) => {
        //     res.status(404).json({
        //         success: false,
        //         message: `Route ${req.originalUrl} not found`
        //     });
        // });
        // Global error handler
        this.app.use((error, req, res, next) => {
            console.error('Global error handler:', error);
            res.status(500).json({
                success: false,
                message: 'Internal server error',
                error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
            });
        });
    }
}
exports.default = new App().app;
//# sourceMappingURL=app.js.map