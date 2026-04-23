import * as emailService from "../src/api/v1/services/emailService";
import nodemailer from "nodemailer";

jest.mock("nodemailer");

describe("Email Service", () => {
    const sendMailMock = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        (nodemailer.createTransport as jest.Mock).mockReturnValue({
            sendMail: sendMailMock,
        });
    });

    describe("sendRegistrationEmail", () => {
        it("should send registration email successfully", async () => {
            sendMailMock.mockResolvedValue(true);
            await emailService.sendRegistrationEmail(
                "test@hotmail.com",
                "John",
                "Worship Night"
            );
            expect(sendMailMock).toHaveBeenCalledWith(
                expect.objectContaining({
                    to: "test@hotmail.com",
                    subject: "Event Registration Confirmation",
                })
            );
        });

        it("should throw if email fails", async () => {
            sendMailMock.mockRejectedValue(new Error("SMTP failure"));
            await expect(
                emailService.sendRegistrationEmail(
                    "test@hotmail.com",
                    "John",
                    "Worship Night"
                )
            ).rejects.toThrow("SMTP failure");
        });
    });
});