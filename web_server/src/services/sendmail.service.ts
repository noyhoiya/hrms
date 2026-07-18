import nodemailer from 'nodemailer';
import { mailConfig } from '../config/mailer.config';
import { logger } from '../utils/logger';

export type SendEmailInput = {
  to: string | { name?: string; address: string } | Array<string | { name?: string; address: string }>;
  subject: string;
  html: string;
  text?: string;
  cc?: SendEmailInput['to'];
  bcc?: SendEmailInput['to'];
  attachments?: { filename: string; content?: Buffer | string; path?: string }[];
  replyTo?: SendEmailInput['to'];
};
export default async function sendLeaveEmail(
  toMail: string,
  subject: string, 
  html: string
) {
  const verificationCode = Math.floor(Math.random() * 900000) + 100000;

  const transporter = nodemailer.createTransport({
    host: mailConfig.host,
    port: mailConfig.port,
    secure: mailConfig.secure ?? false, // 465 = true, 587/25 = false
    auth: { user: mailConfig.user, pass: mailConfig.pass },
  });
  await transporter.verify();
  logger.debug('Mail server is ready to take messages');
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
    from: { name: mailConfig.fromName ?? 'No-Reply', address: mailConfig.fromEmail ?? mailConfig.user },
    to: toMail,
    subject,
    html,
    text: html.replace(/<[^>]+>/g, ' '),
  });

  logger.info(`[mailer] sent to=${toMail} messageId=${info.messageId}`);
  return info;
}



