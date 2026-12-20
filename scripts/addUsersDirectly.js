import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAsFwNnEb-W0VudjJ3iT7nkXyBpSlHfo0I",
  authDomain: "luminousdreams-fb794.firebaseapp.com",
  projectId: "luminousdreams-fb794",
  storageBucket: "luminousdreams-fb794.firebasestorage.app",
  messagingSenderId: "12631134865",
  appId: "1:12631134865:web:33e3816c1ec5fc79372530",
  measurementId: "G-210P6PP8Z1"
};

const usersToAdd = [
  {
    email: 'admin@luminousdreams.com',
    password: 'Admin@Luminous2026',
    displayName: 'Luminous Dreams Director',
    role: 'admin',
    phone: '+91 98765 43210',
    addresses: [
      {
        id: 'addr_1',
        name: 'Luminous Dreams HQ',
        phone: '+91 98765 43210',
        street: '42 Heritage Boulevard, Bandra West',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400050',
        isDefault: true
      }
    ]
  },
  {
    email: 'customer@lifestyle.com',
    password: 'Customer@2026',
    displayName: 'Eleanor Vance',
    role: 'customer',
    phone: '+91 91234 56789',
    addresses: [
      {
        id: 'addr_2',
        name: 'Eleanor Vance',
        phone: '+91 91234 56789',
        street: '12 Kensington Gardens',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560001',
        isDefault: true
      }
    ]
  },
  {
    email: 'vip@luminousdreams.com',
    password: 'Luxury@2026',
    displayName: 'Aanya Sengupta',
    role: 'customer',
    phone: '+91 99887 76655',
    addresses: [
      {
        id: 'addr_3',
        name: 'Aanya Sengupta',
        phone: '+91 99887 76655',
        street: '7B Marine Drive',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400020',
        isDefault: true
      }
    ]
  }
];

async function addUsers() {
  console.log('Connecting to Firebase...');
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  for (const u of usersToAdd) {
    let uid;
    try {
      console.log(`\nRegistering user in Firebase Auth: ${u.email}...`);
      const cred = await createUserWithEmailAndPassword(auth, u.email, u.password);
      uid = cred.user.uid;
      await updateProfile(cred.user, { displayName: u.displayName });
      console.log(`✓ Auth user created successfully with UID: ${uid}`);
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        console.log(`ℹ User ${u.email} already exists in Auth. Signing in to retrieve UID...`);
        const cred = await signInWithEmailAndPassword(auth, u.email, u.password);
        uid = cred.user.uid;
        console.log(`✓ Retrieved UID: ${uid}`);
      } else {
        console.error(`✗ Error creating Auth user ${u.email}:`, err.message);
        continue;
      }
    }

    if (uid) {
      console.log(`Writing profile to Firestore collection 'users/${uid}'...`);
      await setDoc(doc(db, 'users', uid), {
        uid,
        email: u.email,
        displayName: u.displayName,
        role: u.role,
        phone: u.phone,
        addresses: u.addresses,
        createdAt: new Date().toISOString()
      }, { merge: true });
      console.log(`✓ Firestore document 'users/${uid}' created successfully!`);
    }
  }

  console.log('\n=======================================');
  console.log('🎉 ALL USERS CREATED & SYNCED TO FIRESTORE!');
  console.log('=======================================');
  process.exit(0);
}

addUsers().catch(err => {
  console.error('Fatal error adding users:', err);
  process.exit(1);
});

