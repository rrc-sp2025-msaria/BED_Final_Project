import admin from 'firebase-admin';
import { Member } from '../models/memberModel';

const db = admin.firestore();
const membersCollection = db.collection('members');

export const createMember = async (member: Member) => {
  const docRef = await membersCollection.add(member);
  return { id: docRef.id, ...member };
};

export const getMembers = async () => {
  const snapshot = await membersCollection.get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const getMemberById = async (id: string) => {
  const doc = await membersCollection.doc(id).get();
  if (!doc.exists) return null;
  return { id: doc.id, ...doc.data() };
};

export const updateMember = async (id: string, data: Partial<Member>) => {
  await membersCollection.doc(id).update(data);
  const updated = await getMemberById(id);
  return updated;
};

export const deleteMember = async (id: string) => {
  await membersCollection.doc(id).delete();
  return true;
};