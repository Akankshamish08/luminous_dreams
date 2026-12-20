import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  addDoc, 
  updateDoc, 
  query, 
  where, 
  orderBy,
  runTransaction
} from 'firebase/firestore';
import { db, isFirebaseConnected } from './firebaseConfig';
import { updateProduct } from './productService';

const LOCAL_ORDERS_KEY = 'luminous_dreams_orders';

const getInitialOrders = () => [
  {
    id: 'LD-92841',
    createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
    customerId: 'customer-demo-uid',
    customerName: 'Eleanor Vance',
    customerEmail: 'customer@lifestyle.com',
    customerPhone: '+91 91234 56789',
    shippingAddress: {
      name: 'Eleanor Vance',
      phone: '+91 91234 56789',
      street: '12 Kensington Gardens',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560001'
    },
    items: [
      {
        id: 'candle-amber-noir',
        name: 'Amber Noir Hand-Poured Soy Candle',
        price: 1599,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=400&q=80',
        variant: 'Classic Jar (250g)'
      },
      {
        id: 'bag-seraphina-crossbody',
        name: 'The Seraphina Flap Crossbody & Sling',
        price: 4699,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=400&q=80',
        color: 'Ivory Cream'
      }
    ],
    pricing: {
      subtotal: 7897,
      discount: 500,
      couponCode: 'WELCOME500',
      shipping: 0,
      total: 7397
    },
    paymentMethod: 'Razorpay Online',
    paymentStatus: 'Paid',
    paymentId: 'pay_ld_PREVIEW99',
    orderStatus: 'Shipped',
    trackingNumber: 'DELHIVERY-981273921',
    statusTimeline: [
      { status: 'Pending', date: new Date(Date.now() - 3600000 * 24 * 2).toISOString() },
      { status: 'Confirmed', date: new Date(Date.now() - 3600000 * 24 * 1.8).toISOString() },
      { status: 'Processing', date: new Date(Date.now() - 3600000 * 24 * 1.2).toISOString() },
      { status: 'Shipped', date: new Date(Date.now() - 3600000 * 12).toISOString() }
    ]
  }
];

const getStoredOrders = () => {
  const stored = localStorage.getItem(LOCAL_ORDERS_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
  }
  const initial = getInitialOrders();
  localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(initial));
  return initial;
};

const saveStoredOrders = (orders) => {
  localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders));
};

export const generateOrderId = () => {
  const randomPart = Math.floor(10000 + Math.random() * 90000);
  return `LD-${randomPart}`;
};

export const createOrder = async (orderPayload) => {
  const orderId = orderPayload.id || generateOrderId();
  const orderData = {
    ...orderPayload,
    id: orderId,
    createdAt: new Date().toISOString(),
    orderStatus: 'Confirmed',
    paymentStatus: orderPayload.paymentMethod === 'Cash on Delivery' ? 'Pending (COD)' : 'Paid',
    statusTimeline: [
      { status: 'Confirmed', date: new Date().toISOString() }
    ]
  };

  // 1. Try Firestore
  if (isFirebaseConnected && db) {
    try {
      await addDoc(collection(db, 'orders'), orderData);
    } catch (err) {
      console.warn('Error saving order to Firestore:', err.message);
    }
  }

  // 2. Local fallback storage
  const orders = getStoredOrders();
  orders.unshift(orderData);
  saveStoredOrders(orders);

  // 3. Update Inventory for each item
  for (const item of orderData.items) {
    try {
      if (item.stock && item.quantity) {
        const remaining = Math.max(0, item.stock - item.quantity);
        await updateProduct(item.id, { stock: remaining });
      }
    } catch (e) {
      console.warn('Inventory decrement notice:', e);
    }
  }

  // 4. Simulated backend email dispatch
  triggerOrderConfirmationEmail(orderData);

  return orderData;
};

export const fetchOrdersByCustomer = async (customerId, customerEmail) => {
  if (isFirebaseConnected && db && customerId) {
    try {
      const q = query(collection(db, 'orders'), where('customerId', '==', customerId));
      const snap = await getDocs(q);
      if (!snap.empty) {
        return snap.docs.map(d => ({ id: d.id, ...d.data() }));
      }
    } catch (e) {
      console.warn('Error getting customer orders from firestore:', e);
    }
  }

  const all = getStoredOrders();
  return all.filter(o => o.customerId === customerId || (customerEmail && o.customerEmail?.toLowerCase() === customerEmail?.toLowerCase()));
};

export const fetchAllOrders = async () => {
  if (isFirebaseConnected && db) {
    try {
      const snap = await getDocs(collection(db, 'orders'));
      if (!snap.empty) {
        return snap.docs.map(d => ({ id: d.id, ...d.data() }));
      }
    } catch (e) {
      console.warn('Error fetching all orders from firestore:', e);
    }
  }
  return getStoredOrders();
};

export const updateOrderStatus = async (orderId, newStatus, note = '') => {
  const timelineItem = {
    status: newStatus,
    date: new Date().toISOString(),
    note
  };

  if (isFirebaseConnected && db) {
    try {
      const docRef = doc(db, 'orders', orderId);
      await updateDoc(docRef, {
        orderStatus: newStatus
      });
    } catch (e) {
      console.warn('Firestore order status update note:', e);
    }
  }

  const orders = getStoredOrders();
  const idx = orders.findIndex(o => o.id === orderId);
  if (idx !== -1) {
    orders[idx].orderStatus = newStatus;
    orders[idx].statusTimeline = orders[idx].statusTimeline || [];
    orders[idx].statusTimeline.push(timelineItem);
    saveStoredOrders(orders);
    return orders[idx];
  }
  return null;
};

export const triggerOrderConfirmationEmail = (order) => {
  console.log(`[Luminous Dreams Mailer] Dispatching Order Confirmation Email to: ${order.customerEmail}`);
  console.log(`[Order Summary] ID: ${order.id}, Total: ₹${order.pricing?.total}, Items: ${order.items?.length}`);
  // In production, this can invoke a Firebase Cloud Function with SendGrid/Nodemailer/Resend
};

