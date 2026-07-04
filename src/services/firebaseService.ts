import { collection, addDoc, query, orderBy, limit, getDocs, where, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../config/firebase';
import { publicEnv } from '../config/env';

const LOCAL_UPLOAD_SERVER_URL = publicEnv.uploadServerUrl;

export interface RecycledItem {
  id?: string;
  title: string;
  imageUrl: string;
  location: 'Lugar 1' | 'Lugar 2';
  userId: string;
  createdAt: any;
}

let recentItemsCache: RecycledItem[] = [];

export const getCachedRecentItems = () => recentItemsCache;

export const uploadImageAsync = async (uri: string) => {
  try {
    const formData = new FormData();
    formData.append('image', {
      uri,
      name: `item-${Date.now()}.jpg`,
      type: 'image/jpeg',
    } as any);

    const response = await fetch(`${LOCAL_UPLOAD_SERVER_URL}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed with status ${response.status}`);
    }

    const data = await response.json();

    if (!data.url) {
      throw new Error('Upload server did not return an image URL');
    }

    return data.url as string;
  } catch (error) {
    console.error('Local upload error', error);
    throw error;
  }
};

export const addItem = async (item: Omit<RecycledItem, 'id' | 'createdAt'>) => {
  const docRef = await addDoc(collection(db, 'items'), {
    ...item,
    createdAt: serverTimestamp()
  });
  return docRef.id;
};

export const getRecentItems = async (limitCount: number = 5) => {
  const q = query(collection(db, 'items'), orderBy('createdAt', 'desc'), limit(limitCount));
  const querySnapshot = await getDocs(q);
  const items = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RecycledItem));
  recentItemsCache = items;
  return items;
};

export const getItemsByLocation = async (location?: 'Lugar 1' | 'Lugar 2') => {
  let q;
  if (location) {
    q = query(collection(db, 'items'), where('location', '==', location));
  } else {
    q = query(collection(db, 'items'), orderBy('createdAt', 'desc'));
  }
  const querySnapshot = await getDocs(q);
  const items = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RecycledItem));
  return location
    ? items.sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0))
    : items;
};

export const getUserItems = async (userId: string) => {
  const q = query(collection(db, 'items'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RecycledItem));
};

export const deleteItem = async (itemId: string) => {
  await deleteDoc(doc(db, 'items', itemId));
};
