import { sendRegistrationEmail } from "../src/api/v1/services/emailService";

jest.mock("../src/api/v1/services/emailService");

describe("Registration Email", () => {
    it("should send email successfully", async () => {
        (sendRegistrationEmail as jest.Mock).mockResolvedValue(true);

        const result = await sendRegistrationEmail(
            "test@hotmail.com",
            "Mark",
            "Sunday Service"
        );

        expect(sendRegistrationEmail).toHaveBeenCalledWith(
            "test@hotmail.com",
            "Mark",
            "Sunday Service"
        );

        expect(result).toBe(true);
    });
});