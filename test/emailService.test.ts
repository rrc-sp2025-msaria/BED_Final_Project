const sendMailMock = jest.fn();

jest.mock("nodemailer", () => ({
    createTransport: jest.fn(() => ({
        sendMail: sendMailMock,
    })),
}));

import * as emailService from "../services/emailService";

describe("Email Service", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should send registration email", async () => {
        sendMailMock.mockResolvedValue(true);
        await emailService.sendRegistrationEmail(
            "test@hotmail.com",
            "John",
            "Worship Night",
            "2026-05-01"
        );
        expect(sendMailMock).toHaveBeenCalledWith(
            expect.objectContaining({
                to: "test@hotmail.com",
                subject: expect.stringContaining("Registration Confirmed"),
            })
        );
    });

    it("should throw if email fails", async () => {
        sendMailMock.mockRejectedValue(new Error("SMTP failure"));
        await expect(
            emailService.sendRegistrationEmail(
                "test@hotmail.com",
                "John",
                "Worship Night",
                "2026-05-01"
            )
        ).rejects.toThrow("SMTP failure");
    });
});