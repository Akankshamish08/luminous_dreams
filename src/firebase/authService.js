import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection, 
  getDocs,
  serverTimestamp 
} from 'firebase/firestore';
import { auth, db, isFirebaseConnected } from './firebaseConfig';

const LOCAL_USER_KEY = 'luminous_dreams_current_user';
const LOCAL_USERS_LIST = 'luminous_dreams_all_users';

export const ADMIN_EMAILS = [
  'abhishek@gmail.com',
  'bhawna@gmail.com',
  'admin@luminousdreams.com',
  'admin@luminous.com'
];

export const STATIC_ADMINS = {
  'abhishek@gmail.com': {
    password: '12345678',
    user: {
      uid: 'admin_abhishek_static',
      email: 'abhishek@gmail.com',
      displayName: 'Abhishek',
      role: 'admin',
      phone: '+91 98765 43210',
      createdAt: '2026-01-01T00:00:00.000Z',
      addresses: [
        {
          id: 'addr_abh',
          name: 'Abhishek',
          phone: '+91 98765 43210',
          street: 'Luminous Dreams Atelier, Bandra West',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400050',
          isDefault: true
        }
      ]
    }
  },
  'bhawna@gmail.com': {
    password: '12345678',
    user: {
      uid: 'admin_bhawna_static',
      email: 'bhawna@gmail.com',
      displayName: 'Bhawna',
      role: 'admin',
      phone: '+91 98765 43211',
      createdAt: '2026-01-01T00:00:00.000Z',
      addresses: [
        {
          id: 'addr_bhw',
          name: 'Bhawna',
          phone: '+91 98765 43211',
          street: 'Luminous Dreams Atelier, Bandra West',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400050',
          isDefault: true
        }
      ]
    }
  }
};

const getStoredUsers = () => {
  const users = localStorage.getItem(LOCAL_USERS_LIST);
  return users ? JSON.parse(users) : [
    {
      uid: 'admin_abhishek_static',
      email: 'abhishek@gmail.com',
      displayName: 'Abhishek',
      role: 'admin',
      phone: '+91 98765 43210',
      createdAt: new Date().toISOString(),
      addresses: [
        {
          id: 'addr_abh',
          name: 'Abhishek',
          phone: '+91 98765 43210',
          street: 'Luminous Dreams Atelier, Bandra West',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400050',
          isDefault: true
        }
      ]
    },
    {
      uid: 'admin_bhawna_static',
      email: 'bhawna@gmail.com',
      displayName: 'Bhawna',
      role: 'admin',
      phone: '+91 98765 43211',
      createdAt: new Date().toISOString(),
      addresses: [
        {
          id: 'addr_bhw',
          name: 'Bhawna',
          phone: '+91 98765 43211',
          street: 'Luminous Dreams Atelier, Bandra West',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400050',
          isDefault: true
        }
      ]
    },
    {
      uid: 'customer-demo-uid',
      email: 'customer@lifestyle.com',
      displayName: 'Eleanor Vance',
      role: 'customer',
      phone: '+91 91234 56789',
      createdAt: new Date().toISOString(),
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
    }
  ];
};

const saveStoredUsers = (users) => {
  localStorage.setItem(LOCAL_USERS_LIST, JSON.stringify(users));
};

export const formatFirebaseAuthError = (error) => {
  const code = error?.code || '';
  switch (code) {
    case 'auth/email-already-in-use':
      return 'This email is already registered. Please sign in instead.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password. Please check your credentials.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/too-many-requests':
      return 'Access temporarily restricted due to many failed attempts. Try again in a few minutes.';
    default:
      return error?.message?.replace(/^Firebase:\s*(Error\s*)?(\(auth\/[^)]+\)\.?\s*)?/i, '') || 'Authentication error. Please try again.';
  }
};

export const registerUser = async (email, password, displayName, phone = '') => {
  const normEmail = email?.trim().toLowerCase();
  if (STATIC_ADMINS[normEmail]) {
    throw new Error('This administrator account is pre-configured. Please sign in directly on the login page.');
  }

  const isAdmin = ADMIN_EMAILS.includes(normEmail);
  const initialData = {
    email: normEmail,
    displayName,
    phone,
    role: isAdmin ? 'admin' : 'customer',
    addresses: [],
    createdAt: new Date().toISOString()
  };

  if (isFirebaseConnected && auth) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await updateProfile(user, { displayName });

      if (db) {
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          ...initialData,
          createdAt: serverTimestamp()
        });
      }

      return {
        uid: user.uid,
        ...initialData
      };
    } catch (err) {
      throw new Error(formatFirebaseAuthError(err));
    }
  }

  // Local fallback
  const users = getStoredUsers();
  const existing = users.find(u => u.email === normEmail);
  if (existing) {
    throw new Error('This email is already registered. Please sign in instead.');
  }

  const uid = `user_${Date.now()}`;
  const newUser = { uid, ...initialData };
  users.push(newUser);
  saveStoredUsers(users);
  localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(newUser));
  return newUser;
};

export const loginUser = async (email, password) => {
  const normEmail = email?.trim().toLowerCase();

  // 1. Instant Static Administrator Authentication
  if (STATIC_ADMINS[normEmail]) {
    const adminConfig = STATIC_ADMINS[normEmail];
    if (password !== adminConfig.password) {
      throw new Error('Invalid email or password. Please check your credentials.');
    }

    const adminUser = { ...adminConfig.user };
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(adminUser));

    // Ensure present in stored users list
    const users = getStoredUsers();
    const idx = users.findIndex(u => u.email === normEmail);
    if (idx === -1) {
      users.unshift(adminUser);
      saveStoredUsers(users);
    } else {
      users[idx] = { ...users[idx], ...adminUser };
      saveStoredUsers(users);
    }

    // Sync admin record to Firestore for cloud persistence if available
    if (isFirebaseConnected && db) {
      try {
        await setDoc(doc(db, 'users', adminUser.uid), {
          ...adminUser,
          role: 'admin',
          lastLogin: serverTimestamp()
        }, { merge: true });
      } catch (err) {
        console.warn('Note: Could not sync static admin to Firestore:', err);
      }
    }

    return adminUser;
  }

  if (isFirebaseConnected && auth) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Fetch user doc from Firestore
      let userData = null;
      if (db) {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          userData = userDoc.data();
        }
      }

      const merged = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || userData?.displayName || '',
        phone: userData?.phone || '',
        role: userData?.role || (ADMIN_EMAILS.includes(user.email?.toLowerCase()) ? 'admin' : 'customer'),
        addresses: userData?.addresses || []
      };

      localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(merged));
      return merged;
    } catch (err) {
      throw new Error(formatFirebaseAuthError(err));
    }
  }

  // Local fallback
  const users = getStoredUsers();
  const found = users.find(u => u.email === normEmail);
  if (!found) {
    // If not found in demo, allow seamless demo sign-in for quick evaluation
    const isMasterAdmin = ADMIN_EMAILS.includes(normEmail);
    const autoUser = {
      uid: `demo_${Date.now()}`,
      email: normEmail,
      displayName: email.split('@')[0],
      phone: '+91 98000 00000',
      role: isMasterAdmin ? 'admin' : 'customer',
      addresses: [],
      createdAt: new Date().toISOString()
    };
    users.push(autoUser);
    saveStoredUsers(users);
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(autoUser));
    return autoUser;
  }

  localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(found));
  return found;
};

export const logoutUser = async () => {
  if (isFirebaseConnected && auth) {
    await signOut(auth);
  }
  localStorage.removeItem(LOCAL_USER_KEY);
};

export const sendResetPassword = async (email) => {
  if (isFirebaseConnected && auth) {
    try {
      await sendPasswordResetEmail(auth, email);
      return true;
    } catch (err) {
      throw new Error(formatFirebaseAuthError(err));
    }
  }
  return true; // simulated success
};

export const getCurrentUserProfile = async (uid) => {
  if (isFirebaseConnected && db && uid) {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        return { uid: userDoc.id, ...userDoc.data() };
      }
    } catch (e) {
      console.warn('Error reading user profile:', e);
    }
  }

  const stored = localStorage.getItem(LOCAL_USER_KEY);
  if (stored) return JSON.parse(stored);
  return null;
};

export const updateUserProfileData = async (uid, data) => {
  if (isFirebaseConnected && db && uid) {
    try {
      await updateDoc(doc(db, 'users', uid), data);
    } catch (e) {
      console.warn('Error updating user profile:', e);
    }
  }

  const users = getStoredUsers();
  const index = users.findIndex(u => u.uid === uid);
  if (index !== -1) {
    users[index] = { ...users[index], ...data };
    saveStoredUsers(users);
  }

  const current = localStorage.getItem(LOCAL_USER_KEY);
  if (current) {
    const parsed = JSON.parse(current);
    if (parsed.uid === uid) {
      const updated = { ...parsed, ...data };
      localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(updated));
      return updated;
    }
  }
  return data;
};

export const fetchAllCustomers = async () => {
  if (isFirebaseConnected && db) {
    try {
      const snap = await getDocs(collection(db, 'users'));
      if (!snap.empty) {
        return snap.docs.map(d => ({ uid: d.id, ...d.data() }));
      }
    } catch (e) {
      console.warn(e);
    }
  }
  return getStoredUsers();
};

