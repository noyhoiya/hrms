"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = sendLeaveEmail;
const nodemailer_1 = __importDefault(require("nodemailer"));
const mailer_config_1 = require("../config/mailer.config");
const logger_1 = require("../utils/logger");
async function sendLeaveEmail(toMail, subject, html) {
    const verificationCode = Math.floor(Math.random() * 900000) + 100000;
    const transporter = nodemailer_1.default.createTransport({
        host: mailer_config_1.mailConfig.host,
        port: mailer_config_1.mailConfig.port,
        secure: mailer_config_1.mailConfig.secure ?? false, // 465 = true, 587/25 = false
        auth: { user: mailer_config_1.mailConfig.user, pass: mailer_config_1.mailConfig.pass },
    });
    await transporter.verify();
    logger_1.logger.debug('Mail server is ready to take messages');
    // const mailOptions = {
    //   from: {
    //     name: mailConfig.fromName ?? 'No-Reply',
    //     address: mailConfig.fromEmail ?? mailConfig.user, // ควรมีอีเมลจริง
    //   },
    //   to: toMail,
    //   subject: 'New Leave Request',
    //   text: `New leave request from: ${applicantName}\nReason: ${reason}\nOTP: ${verificationCode}`,
    //   html: `
    //     <div style="text-align:center">
    //       <h3>Your Verification Code: ${verificationCode}</h3>
    //       <p style="font-size:18px">There is a new leave request from: <b>${applicantName}</b></p>
    //       <p style="font-size:16px">Reason of Leave: ${reason}</p>
    //     </div>
    //     <hr style="margin:24px 0;">
    //     <p style="text-align:center">Thank you for using our service.</p>
    //   `,
    // };
    // ใช้ await เพื่อให้ผู้เรียกจับ error/ผลลัพธ์ได้
    const info = await transporter.sendMail({
        from: { name: mailer_config_1.mailConfig.fromName ?? 'No-Reply', address: mailer_config_1.mailConfig.fromEmail ?? mailer_config_1.mailConfig.user },
        to: toMail,
        subject,
        html,
        text: html.replace(/<[^>]+>/g, ' '),
    });
    logger_1.logger.info(`[mailer] sent to=${toMail} messageId=${info.messageId}`);
    return info;
}
//# sourceMappingURL=sendmail.service.js.map