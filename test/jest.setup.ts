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
    db: {
        collection: jest.fn(() => ({
            add: jest.fn(),
            get: jest.fn(),
            doc: jest.fn(() => ({
                get: jest.fn(),
                update: jest.fn(),
                delete: jest.fn(),
                set: jest.fn
            })),
            where: jest.fn(() => ({
                limit: jest.fn(() => ({
                    get: jest.fn(),
                })),
            })),
        })),
        runTransaction: jest.fn(),
        batch: jest.fn(),
    },
}));

afterEach(() => {
    jest.clearAllMocks();
});

afterAll(() => {
    jest.resetModules();
});