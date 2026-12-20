import { collection, addDoc } from 'firebase/firestore';
import { db, isFirebaseConnected } from './firebaseConfig';

const LOCAL_SUBSCRIBERS = 'luminous_dreams_subscribers';
const LOCAL_INQUIRIES = 'luminous_dreams_inquiries';

export const subscribeNewsletter = async (email) => {
  const subscriber = {
    email: email.trim().toLowerCase(),
    subscribedAt: new Date().toISOString()
  };

  if (isFirebaseConnected && db) {
    try {
      await addDoc(collection(db, 'newsletterSubscribers'), subscriber);
    } catch (e) {
      console.warn('Firestore subscriber save error:', e);
    }
  }

  const stored = JSON.parse(localStorage.getItem(LOCAL_SUBSCRIBERS) || '[]');
  if (!stored.includes(subscriber.email)) {
    stored.push(subscriber.email);
    localStorage.setItem(LOCAL_SUBSCRIBERS, JSON.stringify(stored));
  }
  return true;
};

export const submitContactInquiry = async (formData) => {
  const inquiry = {
    ...formData,
    createdAt: new Date().toISOString(),
    status: 'new'
  };

  if (isFirebaseConnected && db) {
    try {
      await addDoc(collection(db, 'contactInquiries'), inquiry);
    } catch (e) {
      console.warn('Firestore contact inquiry save error:', e);
    }
  }

  const stored = JSON.parse(localStorage.getItem(LOCAL_INQUIRIES) || '[]');
  stored.push(inquiry);
  localStorage.setItem(LOCAL_INQUIRIES, JSON.stringify(stored));
  return true;
};

