import { collection, getDocs, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db, isFirebaseConnected } from './firebaseConfig';
import { initialCoupons } from './seedData';

const LOCAL_COUPONS_KEY = 'luminous_dreams_coupons';

const getStoredCoupons = () => {
  const stored = localStorage.getItem(LOCAL_COUPONS_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
  }
  localStorage.setItem(LOCAL_COUPONS_KEY, JSON.stringify(initialCoupons));
  return initialCoupons;
};

const saveStoredCoupons = (coupons) => {
  localStorage.setItem(LOCAL_COUPONS_KEY, JSON.stringify(coupons));
};

export const fetchAllCoupons = async () => {
  if (isFirebaseConnected && db) {
    try {
      const snap = await getDocs(collection(db, 'coupons'));
      if (!snap.empty) {
        return snap.docs.map(d => ({ id: d.id, ...d.data() }));
      }
    } catch (e) {
      console.warn('Error reading coupons from firestore:', e);
    }
  }
  return getStoredCoupons();
};

export const validateCoupon = async (code, orderAmount) => {
  const coupons = await fetchAllCoupons();
  const coupon = coupons.find(c => c.code.toUpperCase() === code.trim().toUpperCase());

  if (!coupon) {
    throw new Error('Invalid discount coupon code.');
  }

  if (!coupon.isActive) {
    throw new Error('This coupon is currently inactive.');
  }

  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
    throw new Error('This coupon code has expired.');
  }

  if (coupon.minOrderAmount && orderAmount < coupon.minOrderAmount) {
    throw new Error(`Minimum order of ₹${coupon.minOrderAmount} required for this coupon.`);
  }

  let discount = 0;
  if (coupon.type === 'percentage') {
    discount = Math.round((orderAmount * coupon.discountPercent) / 100);
  } else {
    discount = coupon.discountAmount;
  }

  return {
    ...coupon,
    calculatedDiscount: Math.min(discount, orderAmount)
  };
};

export const saveCoupon = async (couponData) => {
  const code = couponData.code.toUpperCase().trim();
  const newCoupon = {
    ...couponData,
    id: code,
    code,
    createdAt: new Date().toISOString()
  };

  if (isFirebaseConnected && db) {
    try {
      await setDoc(doc(db, 'coupons', code), newCoupon);
    } catch (e) {
      console.warn('Error saving coupon in firestore:', e);
    }
  }

  const list = getStoredCoupons();
  const idx = list.findIndex(c => c.code === code);
  if (idx !== -1) {
    list[idx] = newCoupon;
  } else {
    list.push(newCoupon);
  }
  saveStoredCoupons(list);
  return newCoupon;
};

export const deleteCoupon = async (code) => {
  if (isFirebaseConnected && db) {
    try {
      await deleteDoc(doc(db, 'coupons', code));
    } catch (e) {
      console.warn('Error deleting coupon in firestore:', e);
    }
  }

  const list = getStoredCoupons();
  const filtered = list.filter(c => c.code !== code);
  saveStoredCoupons(filtered);
  return true;
};

