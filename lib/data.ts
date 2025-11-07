import {collection, addDoc, serverTimestamp, doc, deleteDoc, getDocs, query, orderBy, limit} from 'firebase/firestore';
import {db, enabled} from './firebase';
import type {Babysitter, Booking, Review} from './types';

export async function createBabysitter(data: Babysitter) {
  if (!enabled) throw new Error('Database not configured');
  const ref = await addDoc(collection(db, 'babysitters'), {
    ...data,
    createdAt: Date.now()
  });
  return {...data, id: ref.id};
}

export async function listBabysitters(max: number = 100): Promise<Babysitter[]> {
  if (!enabled) return [];
  const q = query(collection(db, 'babysitters'), orderBy('createdAt', 'desc'), limit(max));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({id: d.id, ...(d.data() as any)}));
}

export async function deleteBabysitter(id: string) {
  if (!enabled) throw new Error('Database not configured');
  await deleteDoc(doc(db, 'babysitters', id));
}

export async function createBooking(data: Booking) {
  if (!enabled) throw new Error('Database not configured');
  const ref = await addDoc(collection(db, 'bookings'), {
    ...data,
    createdAt: serverTimestamp()
  });
  return {...data, id: ref.id};
}

export async function createReview(data: Review) {
  if (!enabled) throw new Error('Database not configured');
  const ref = await addDoc(collection(db, 'reviews'), {
    ...data,
    createdAt: serverTimestamp()
  });
  return {...data, id: ref.id};
}
