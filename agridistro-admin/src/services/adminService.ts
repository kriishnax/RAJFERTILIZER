import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
  addDoc,
  serverTimestamp,
  getDoc,
  getDocs,
} from 'firebase/firestore';
import { db } from './firebase';

// ── Orders ────────────────────────────────────────────────────────────────────
export function subscribeToAllOrders(
  callback: (orders: any[]) => void,
) {
  const q = query(
    collection(db, 'orders'),
    orderBy('createdAt', 'desc'),
  );
  return onSnapshot(q, snap => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  }, error => console.error('Orders error:', error));
}

export async function updateOrderStatus(
  orderId: string,
  status:  string,
  note?:   string,
) {
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      status,
      ...(note ? { adminNote: note } : {}),
      ...(status === 'dispatched'
        ? { dispatchedAt: serverTimestamp() }
        : {}),
      updatedAt: serverTimestamp(),
    });
    console.log('Order updated:', orderId, status);
  } catch (error) {
    console.error('Error updating order:', error);
    throw error;
  }
}

// ── Retailers ─────────────────────────────────────────────────────────────────
export function subscribeToAllRetailers(
  callback: (retailers: any[]) => void,
) {
  const q = query(
    collection(db, 'retailers'),
    orderBy('createdAt', 'desc'),
  );
  return onSnapshot(q, snap => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  }, error => console.error('Retailers error:', error));
}

export async function updateRetailer(
  retailerId: string,
  data: {
    creditLimit?: number;
    isActive?:    boolean;
    address?:     string;
  },
) {
  try {
    await updateDoc(doc(db, 'retailers', retailerId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
    console.log('Retailer updated:', retailerId);
  } catch (error) {
    console.error('Error updating retailer:', error);
    throw error;
  }
}

export async function recordPayment(
  retailerId:  string,
  amount:      number,
  method:      string,
  referenceNo: string,
  note:        string,
) {
  try {
    // 1. Add payment document
    await addDoc(collection(db, 'payments'), {
      retailerId,
      amount,
      method,
      referenceNo,
      note,
      recordedBy: 'admin',
      createdAt:  serverTimestamp(),
    });

    // 2. Get current creditUsed
    const retailerRef  = doc(db, 'retailers', retailerId);
    const retailerSnap = await getDoc(retailerRef);
    const retailer     = retailerSnap.data();

    // 3. Decrement creditUsed
    await updateDoc(retailerRef, {
      creditUsed: (retailer?.creditUsed ?? 0) - amount,
      updatedAt:  serverTimestamp(),
    });

    console.log('Payment recorded:', amount, method);
  } catch (error) {
    console.error('Error recording payment:', error);
    throw error;
  }
}

// ── Products ──────────────────────────────────────────────────────────────────
export function subscribeToAllProducts(
  callback: (products: any[]) => void,
) {
  const q = query(
    collection(db, 'products'),
    orderBy('name'),
  );
  return onSnapshot(q, snap => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  }, error => console.error('Products error:', error));
}

export async function addProduct(data: {
  name:              string;
  company:           string;
  category:          string;
  pricePerUnit:      number;
  stockQuantity:     number;
  minOrderQty:       number;
  lowStockThreshold: number;
  isActive:          boolean;
}) {
  try {
    await addDoc(collection(db, 'products'), {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    console.log('Product added:', data.name);
  } catch (error) {
    console.error('Error adding product:', error);
    throw error;
  }
}

export async function updateProduct(
  productId: string,
  data:      any,
) {
  try {
    await updateDoc(doc(db, 'products', productId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
    console.log('Product updated:', productId);
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
}

// ── Analytics ─────────────────────────────────────────────────────────────────
export async function getOrderStats() {
  try {
    const snap   = await getDocs(collection(db, 'orders'));
    const orders = snap.docs.map(d => ({
      id: d.id,
      ...d.data(),
    })) as any[];

    const total   = orders.length;
    const pending = orders.filter(o => o.status === 'pending').length;
    const revenue = orders
      .filter(o => o.status !== 'rejected')
      .reduce((sum, o) => sum + (o.totalAmount ?? 0), 0);

    return { total, pending, revenue };
  } catch (error) {
    console.error('Error getting stats:', error);
    return { total: 0, pending: 0, revenue: 0 };
  }
}