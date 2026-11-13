import { 
  collection, 
  doc, 
  setDoc, 
  writeBatch, 
  getDocs 
} from 'firebase/firestore';
import { db, isFirebaseConnected } from './firebaseConfig';
import { initialProducts, initialCoupons, initialCategories } from './seedData';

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

export const seedAllToFirestore = async () => {
  if (!db) {
    throw new Error('Firestore is not initialized.');
  }

  const batch = writeBatch(db);

  // 1. Seed Products
  for (const product of initialProducts) {
    const { id, ...data } = product;
    const prodRef = doc(db, 'products', id);
    batch.set(prodRef, data);
  }

  // 2. Seed Coupons
  for (const coupon of initialCoupons) {
    const { code, ...data } = coupon;
    const couponRef = doc(db, 'coupons', code);
    batch.set(couponRef, { code, ...data });
  }

  // 3. Seed Categories
  for (const cat of initialCategories) {
    const { id, ...data } = cat;
    const catRef = doc(db, 'categories', id);
    batch.set(catRef, data);
  }

  // 4. Seed Reviews
  for (const rev of initialReviews) {
    const { id, ...data } = rev;
    const revRef = doc(db, 'reviews', id);
    batch.set(revRef, data);
  }

  await batch.commit();
  return true;
};

