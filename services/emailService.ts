import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export const sendRegistrationEmail = async (
    to: string,
    memberName: string,
    eventName: string,
    eventDate: string
): Promise<void> => {
    await transporter.sendMail({
        from: `"Church System" <${process.env.SMTP_USER}>`,
        to,
        subject: `Registration Confirmed: ${eventName}`,
        html: `
            <h2>Hi ${memberName},</h2>
            <p>You have successfully registered for:</p>
            <h3>${eventName}</h3>
            <h3>Date:${eventDate}</h3>
            <p>We look forward to seeing you! God Bless!</p>
        `,
    });
};