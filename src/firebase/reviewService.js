import { collection, getDocs, addDoc, deleteDoc, doc, query, where } from 'firebase/firestore';
import { db, isFirebaseConnected } from './firebaseConfig';

const LOCAL_REVIEWS_KEY = 'luminous_dreams_reviews';

const initialReviews = [
  {
    id: 'rev_1',
    productId: 'candle-amber-noir',
    userName: 'Sophia Martinez',
    rating: 5,
    title: 'The ultimate luxury evening candle',
    comment: 'The scent throw is incredible without being overpowering. The amber and cedar notes transform my entire living room into a high-end European sanctuary.',
    date: '2026-10-14'
  },
  {
    id: 'rev_2',
    productId: 'candle-amber-noir',
    userName: 'Kavita Sharma',
    rating: 5,
    title: 'Pure bliss and clean burn',
    comment: 'Truly hand-poured quality. No tunneling, no black soot, and the gold lid is so chic. Worth every single rupee!',
    date: '2026-11-02'
  },
  {
    id: 'rev_3',
    productId: 'bag-elysian-tote',
    userName: 'Priya Narayanan',
    rating: 5,
    title: 'Flawless craftsmanship & fits my 14" laptop',
    comment: 'The leather aroma and pebble texture are extraordinary. Perfect work tote that transitions into evening dinner effortlessly.',
    date: '2026-10-28'
  },
  {
    id: 'rev_4',
    productId: 'bag-seraphina-crossbody',
    userName: 'Claire Dupont',
    rating: 5,
    title: 'Stunning luxury twist lock',
    comment: 'I get stopped every time I wear this bag. The ivory shade is warm and rich, and the hardware has that bespoke vintage feel.',
    date: '2026-11-08'
  }
];

const getStoredReviews = () => {
  const stored = localStorage.getItem(LOCAL_REVIEWS_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
  }
  localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(initialReviews));
  return initialReviews;
};

const saveStoredReviews = (reviews) => {
  localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(reviews));
};

export const fetchReviewsForProduct = async (productId) => {
  if (isFirebaseConnected && db) {
    try {
      const q = query(collection(db, 'reviews'), where('productId', '==', productId));
      const snap = await getDocs(q);
      if (!snap.empty) {
        return snap.docs.map(d => ({ id: d.id, ...d.data() }));
      }
    } catch (e) {
      console.warn('Error fetching reviews from firestore:', e);
    }
  }

  const all = getStoredReviews();
  return all.filter(r => r.productId === productId);
};

export const fetchAllReviews = async () => {
  if (isFirebaseConnected && db) {
    try {
      const snap = await getDocs(collection(db, 'reviews'));
      if (!snap.empty) {
        return snap.docs.map(d => ({ id: d.id, ...d.data() }));
      }
    } catch (e) {
      console.warn('Error fetching all reviews:', e);
    }
  }
  return getStoredReviews();
};

export const submitReview = async (reviewData) => {
  const newReview = {
    ...reviewData,
    date: new Date().toISOString().split('T')[0]
  };

  if (isFirebaseConnected && db) {
    try {
      const docRef = await addDoc(collection(db, 'reviews'), newReview);
      return { id: docRef.id, ...newReview };
    } catch (e) {
      console.warn('Error adding review in firestore:', e);
    }
  }

  const all = getStoredReviews();
  const saved = { id: `rev_${Date.now()}`, ...newReview };
  all.unshift(saved);
  saveStoredReviews(all);
  return saved;
};

export const deleteReview = async (reviewId) => {
  if (isFirebaseConnected && db) {
    try {
      await deleteDoc(doc(db, 'reviews', reviewId));
    } catch (e) {
      console.warn('Error deleting review from firestore:', e);
    }
  }

  const all = getStoredReviews();
  const filtered = all.filter(r => r.id !== reviewId);
  saveStoredReviews(filtered);
  return true;
};
