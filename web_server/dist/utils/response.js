"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createResponse = void 0;
const createResponse = (res, statusCode, message, data, error) => {
    const response = {
        success: statusCode >= 200 && statusCode < 300,
        message
    };
    if (data)
        response.data = data;
    if (error)
        response.error = error;
    return res.status(statusCode).json(response);
};
exports.createResponse = createResponse;
//# sourceMappingURL=response.js.map