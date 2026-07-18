export type SendEmailInput = {
    to: string | {
        name?: string;
        address: string;
    } | Array<string | {
        name?: string;
        address: string;
    }>;
    subject: string;
    html: string;
    text?: string;
    cc?: SendEmailInput['to'];
    bcc?: SendEmailInput['to'];
    attachments?: {
        filename: string;
        content?: Buffer | string;
        path?: string;
    }[];
    replyTo?: SendEmailInput['to'];
};
export default function sendLeaveEmail(toMail: string, subject: string, html: string): Promise<import("nodemailer/lib/smtp-transport").SentMessageInfo>;
//# sourceMappingURL=sendmail.service.d.ts.map