import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy,
  writeBatch
} from 'firebase/firestore';
import { db, isFirebaseConnected } from './firebaseConfig';
import { initialProducts } from './seedData';

const LOCAL_STORAGE_KEY = 'luminous_dreams_products';

const getLocalProducts = () => {
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
  }
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialProducts));
  return initialProducts;
};

const saveLocalProducts = (products) => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(products));
};

export const fetchAllProducts = async () => {
  if (isFirebaseConnected && db) {
    try {
      const colRef = collection(db, 'products');
      const snapshot = await getDocs(colRef);
      if (!snapshot.empty) {
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      }
      // If collection is empty on Firestore, seed it automatically
      await seedProductsToFirestore();
      const newSnapshot = await getDocs(colRef);
      return newSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (err) {
      console.warn('Falling back to local products store:', err.message);
    }
  }
  return getLocalProducts();
};

export const fetchProductById = async (id) => {
  if (isFirebaseConnected && db) {
    try {
      const docRef = doc(db, 'products', id);
      const snapshot = await getDoc(docRef);
      if (snapshot.exists()) {
        return { id: snapshot.id, ...snapshot.data() };
      }
    } catch (err) {
      console.warn('Error fetching product from firestore:', err.message);
    }
  }
  const products = getLocalProducts();
  return products.find(p => p.id === id) || null;
};

export const createProduct = async (productData) => {
  const newProduct = {
    ...productData,
    rating: productData.rating || 5.0,
    reviewCount: productData.reviewCount || 0,
    createdAt: new Date().toISOString()
  };

  if (isFirebaseConnected && db) {
    try {
      const docRef = await addDoc(collection(db, 'products'), newProduct);
      return { id: docRef.id, ...newProduct };
    } catch (err) {
      console.warn('Error creating product in firestore:', err.message);
    }
  }

  const products = getLocalProducts();
  const generatedId = `prod_${Date.now()}`;
  const saved = { id: generatedId, ...newProduct };
  products.unshift(saved);
  saveLocalProducts(products);
  return saved;
};

export const updateProduct = async (id, updatedFields) => {
  if (isFirebaseConnected && db) {
    try {
      const docRef = doc(db, 'products', id);
      await updateDoc(docRef, updatedFields);
      return { id, ...updatedFields };
    } catch (err) {
      console.warn('Error updating product in firestore:', err.message);
    }
  }

  const products = getLocalProducts();
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    products[index] = { ...products[index], ...updatedFields };
    saveLocalProducts(products);
    return products[index];
  }
  return null;
};

export const deleteProduct = async (id) => {
  if (isFirebaseConnected && db) {
    try {
      const docRef = doc(db, 'products', id);
      await deleteDoc(docRef);
      return true;
    } catch (err) {
      console.warn('Error deleting product from firestore:', err.message);
    }
  }

  const products = getLocalProducts();
  const filtered = products.filter(p => p.id !== id);
  saveLocalProducts(filtered);
  return true;
};

export const seedProductsToFirestore = async () => {
  if (!isFirebaseConnected || !db) return false;
  try {
    const batch = writeBatch(db);
    for (const prod of initialProducts) {
      const { id, ...data } = prod;
      const ref = doc(db, 'products', id);
      batch.set(ref, data);
    }
    await batch.commit();
    return true;
  } catch (e) {
    console.error('Seeding firestore failed:', e);
    return false;
  }
};

