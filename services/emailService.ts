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
    eventName: string
): Promise<void> => {
    await transporter.sendMail({
        from: `"JA1 Event Team" <${process.env.SMTP_USER}>`,
        to,
        subject: `Registration Confirmed: ${eventName}`,
        text: `You have registered for: ${eventName}`,
        html: `
            <h2>Registration Confirmed</h2>
            <p>Hello <b>${memberName}</b>,</p>
            <p>You have successfully registered for:</p>
            <h3>${eventName}</h3>
            <p>We look forward to seeing you! God Bless!</p>
        `,
    });
};