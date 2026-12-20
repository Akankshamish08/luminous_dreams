import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { initialProducts, initialCoupons, initialCategories } from '../src/firebase/seedData.js';

const firebaseConfig = {
  apiKey: "AIzaSyAsFwNnEb-W0VudjJ3iT7nkXyBpSlHfo0I",
  authDomain: "luminousdreams-fb794.firebaseapp.com",
  projectId: "luminousdreams-fb794",
  storageBucket: "luminousdreams-fb794.firebasestorage.app",
  messagingSenderId: "12631134865",
  appId: "1:12631134865:web:33e3816c1ec5fc79372530",
  measurementId: "G-210P6PP8Z1"
};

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

async function seed() {
  console.log('Connecting to Firebase project luminousdreams-fb794...');
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);

  console.log('1. Seeding products...');
  for (const p of initialProducts) {
    const { id, ...data } = p;
    await setDoc(doc(db, 'products', id), data);
    console.log(`   + Added product: ${p.name}`);
  }

  console.log('2. Seeding coupons...');
  for (const c of initialCoupons) {
    const { id, ...data } = c;
    await setDoc(doc(db, 'coupons', c.code), data);
    console.log(`   + Added coupon: ${c.code}`);
  }

  console.log('3. Seeding categories...');
  for (const cat of initialCategories) {
    const { id, ...data } = cat;
    await setDoc(doc(db, 'categories', id), data);
    console.log(`   + Added category: ${cat.name}`);
  }

  console.log('4. Seeding reviews...');
  for (const rev of initialReviews) {
    const { id, ...data } = rev;
    await setDoc(doc(db, 'reviews', id), data);
    console.log(`   + Added review from: ${rev.userName}`);
  }

  console.log('\nSUCCESS! Cloud Firestore is now completely populated.');
  process.exit(0);
}

seed().catch(err => {
  console.error('\nERROR during seeding:', err.message);
  if (err.message.includes('permission-denied') || err.message.includes('Missing or insufficient permissions')) {
    console.error('\n--> IMPORTANT: Your Firestore Security Rules in Firebase Console are blocking writes.');
    console.error('--> Go to Firebase Console -> Cloud Firestore -> Rules tab.');
    console.error('--> Change `allow read, write: if false;` to `allow read, write: if true;` and click Publish.');
  }
  process.exit(1);
});

