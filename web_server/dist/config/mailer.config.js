"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mailConfig = void 0;
require("dotenv/config");
exports.mailConfig = {
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT || 587),
    secure: String(process.env.MAIL_SECURE || 'false').toLowerCase() === 'true',
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
    fromName: process.env.MAIL_FROM_NAME || 'Notifier',
    fromEmail: process.env.MAIL_FROM_EMAIL || process.env.MAIL_USER,
};
for (const [k, v] of Object.entries(exports.mailConfig)) {
    if (v === undefined || v === null || v === '') {
        throw new Error(`Missing env for ${k}`);
    }
}
//# sourceMappingURL=mailer.config.js.map