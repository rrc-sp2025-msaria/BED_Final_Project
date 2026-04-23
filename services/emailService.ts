import nodemailer from "nodemailer";

// Create reusable transporter
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

// Send registration confirmation email
export const sendRegistrationEmail = async (
    to: string,
    name: string,
    event: string
): Promise<void> => {
    await transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to,
        subject: "Event Registration Confirmation",
        text: `You have registered for: ${event}`,
        html: `
            <h2>Registration Confirmed</h2>
            <p>Hello <b>${name}</b>,</p>
            <p>You have successfully registered for:</p>
            <h3>${event}</h3>
            <p>We look forward to seeing you!</p>
        `,
    });
};