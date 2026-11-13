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

export const ADMIN_EMAILS = ['admin@luminousdreams.com', 'admin@luminous.com'];

const getStoredUsers = () => {
  const users = localStorage.getItem(LOCAL_USERS_LIST);
  return users ? JSON.parse(users) : [
    {
      uid: 'admin-master-uid',
      email: 'admin@luminousdreams.com',
      displayName: 'Luminous Dreams Director',
      role: 'admin',
      phone: '+91 98765 43210',
      createdAt: new Date().toISOString(),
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

export const registerUser = async (email, password, displayName, phone = '') => {
  const isAdmin = ADMIN_EMAILS.includes(email.toLowerCase());
  const initialData = {
    email: email.toLowerCase(),
    displayName,
    phone,
    role: isAdmin ? 'admin' : 'customer',
    addresses: [],
    createdAt: new Date().toISOString()
  };

  if (isFirebaseConnected && auth) {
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
  }

  // Local fallback
  const users = getStoredUsers();
  const existing = users.find(u => u.email === email.toLowerCase());
  if (existing) {
    throw new Error('An account with this email already exists.');
  }

  const uid = `user_${Date.now()}`;
  const newUser = { uid, ...initialData };
  users.push(newUser);
  saveStoredUsers(users);
  localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(newUser));
  return newUser;
};

export const loginUser = async (email, password) => {
  if (isFirebaseConnected && auth) {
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
  }

  // Local fallback
  const users = getStoredUsers();
  const found = users.find(u => u.email === email.toLowerCase());
  if (!found) {
    // If not found in demo, allow seamless demo sign-in for quick evaluation
    const isMasterAdmin = ADMIN_EMAILS.includes(email.toLowerCase());
    const autoUser = {
      uid: `demo_${Date.now()}`,
      email: email.toLowerCase(),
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
    await sendPasswordResetEmail(auth, email);
    return true;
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
