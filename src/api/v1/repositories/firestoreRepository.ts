import { db } from "../../../../config/firebaseConfig";

// CREATE
export const createDocument = async <T>(
    collectionName: string,
    data: Partial<T>
): Promise<string> => {
    try {
        const docRef = await db.collection(collectionName).add(data);
        return docRef.id;
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
        throw new Error(
            `Failed to create document in ${collectionName}: ${errorMessage}`
        );
    }
};

// GET ALL
export const getAllDocuments = async <T>(
    collectionName: string
): Promise<(T & { id: string })[]> => {
    try {
        const snapshot = await db.collection(collectionName).get();
        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as T),
        }));
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
        throw new Error(
            `Failed to retrieve all documents in ${collectionName}: ${errorMessage}`
        );
    }
};

// GET BY ID
export const getDocById = async <T>(
    collectionName: string,
    id: string
): Promise<(T & { id: string }) | null> => {
    try {
        const docRef = db.collection(collectionName).doc(id);
        const snapshot = await docRef.get();
        if (!snapshot.exists) {
            return null;
        }
        return {
            id: snapshot.id,
            ...(snapshot.data() as T),
        };
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
        throw new Error(
            `Failed to find document in ${collectionName}: ${errorMessage}`
        );
    }
};

// UPDATE
export const updateDocument = async <T>(
    collectionName: string,
    id: string,
    data: Partial<T>
): Promise<void> => {
    try {
        await db.collection(collectionName).doc(id).update(data);
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
        throw new Error(
            `Failed to update document in ${collectionName}: ${errorMessage}`
        );
    }
};

// DELETE
export const deleteDocument = async (
    collectionName: string,
    id: string
): Promise<void> => {
    try {
        await db.collection(collectionName).doc(id).delete();
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
        throw new Error(
            `Failed to delete document in ${collectionName}: ${errorMessage}`
        );
    }
};