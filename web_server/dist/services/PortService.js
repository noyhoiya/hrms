"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const net_1 = __importDefault(require("net"));
class PortService {
    findAvailablePort(port, callback) {
        const server = net_1.default.createServer();
        server.once('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                this.findAvailablePort(port + 1, callback);
            }
            else {
                callback(err);
            }
        });
        server.once('listening', () => {
            server.close(() => callback(null, port));
        });
        server.listen(port);
    }
}
exports.default = PortService;
//# sourceMappingURL=PortService.js.map