import admin from 'firebase-admin';
import { Member } from '../../../../models/memberModel';

const db = admin.firestore();
const membersCollection = db.collection('members');

// Create a new member
export const createMember = async (member: Member) => {
  const docRef = await membersCollection.add(member);
  return { id: docRef.id, ...member };
};

// Get all members
export const getMembers = async () => {
  const snapshot = await membersCollection.get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Member));
};

// Get member by ID
export const getMemberById = async (id: string) => {
  const doc = await membersCollection.doc(id).get();
  if (!doc.exists) return null;
  return { id: doc.id, ...doc.data() } as Member;
};

// Update member by ID
export const updateMember = async (id: string, data: Partial<Member>) => {
  const docRef = membersCollection.doc(id);
  const doc = await docRef.get();
  if (!doc.exists) return null;
  await docRef.update(data);
  const updatedDoc = await docRef.get();
  return { id: updatedDoc.id, ...updatedDoc.data() } as Member;
};

// Delete member by ID
export const deleteMember = async (id: string) => {
  const docRef = membersCollection.doc(id);
  const doc = await docRef.get();
  if (!doc.exists) return false;
  await docRef.delete();
  return true;
};