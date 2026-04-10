import { db } from '../../../../config/firebaseConfig';
import { Registration } from '../../../../models/registrationModel';

const collection = db.collection('registrations');

export const createRegistration = async (registration: Registration) => {
  const doc = await collection.add(registration);
  return { id: doc.id, ...registration };
};

export const getRegistrations = async () => {
  const snapshot = await collection.get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};