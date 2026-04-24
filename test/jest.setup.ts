jest.mock("nodemailer", () => ({
    createTransport: jest.fn(() => ({
        sendMail: jest.fn().mockResolvedValue(true),
    })),
}));

jest.mock("../config/firebaseConfig", () => ({
    auth: {
        verifyIdToken: jest.fn().mockResolvedValue({
            uid: "test-user",
            email: "admin@church.com",
            role: "admin",
        }),
        getUser: jest.fn(),
        createUser: jest.fn().mockResolvedValue({
        uid: "firebase-uid-123"
    }),
    deleteUser: jest.fn().mockResolvedValue(true)
    },
}));

afterEach(() => {
    jest.clearAllMocks();
});

afterAll(() => {
    jest.resetModules();
});