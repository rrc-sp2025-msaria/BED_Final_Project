import * as service from "../services/registrationService";
import * as repo from "../src/api/v1/repositories/registrationRepository";
import * as mailer from "../services/emailService";

jest.mock("../src/api/v1/repositories/registrationRepository");
jest.mock("../services/emailService");

describe("Registration Service", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should create registration and send email", async () => {
        (repo.findRegistration as jest.Mock).mockResolvedValue(false);
        (repo.createRegistration as jest.Mock).mockResolvedValue({
            id: "1",
            name: "Mark",
            email: "test@mail.com",
            event: "Worship Night",
        });
        const result = await service.register({
            name: "Mark",
            email: "test@mail.com",
            event: "Worship Night",
        });
        expect(result).toHaveProperty("id");
        expect(mailer.sendRegistrationEmail).toHaveBeenCalled();
    });

    it("should reject duplicate registration", async () => {
        (repo.findRegistration as jest.Mock).mockResolvedValue(true);
        await expect(
            service.register({
                name: "Mark",
                email: "test@mail.com",
                event: "Worship Night",
            })
        ).rejects.toThrow("Already registered");
    });
});