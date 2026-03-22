import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  doc,
  addDoc,
  updateDoc,
  getDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';

export interface CartItem {
  productId: string;
  quantity:  number;
}

export interface PlaceOrderResult {
  success: boolean;
  orderId: string;
}

// ── Place Order ───────────────────────────────────────────────────────────────
export async function placeOrder(
  retailerId: string,
  cartItems:  CartItem[],
): Promise<PlaceOrderResult> {

  // 1. Get retailer profile
  const retailerSnap = await getDoc(doc(db, 'retailers', retailerId));
  const retailer     = retailerSnap.data();

  if (!retailer) {
    throw new Error('Retailer profile not found. Contact your distributor.');
  }
  if (!retailer.isActive) {
    throw new Error('Your account is not active yet. Contact your distributor.');
  }

  // 2. Enrich cart items with live product prices
  let orderTotal     = 0;
  const enrichedItems = [];

  for (const item of cartItems) {
    const productSnap = await getDoc(doc(db, 'products', item.productId));
    const product     = productSnap.data();

    if (!product || !product.isActive) {
      throw new Error('One or more products are no longer available.');
    }

    const subtotal = product.pricePerUnit * item.quantity;
    orderTotal    += subtotal;

    enrichedItems.push({
      productId:    item.productId,
      productName:  product.name,
      quantity:     item.quantity,
      pricePerUnit: product.pricePerUnit,
      subtotal,
    });
  }

  // 3. Validate credit limit
  const available = retailer.creditLimit - retailer.creditUsed;
  if (orderTotal > available) {
    throw new Error(
      `Order value ₹${orderTotal.toLocaleString('en-IN')} exceeds ` +
      `your available credit ₹${available.toLocaleString('en-IN')}.`
    );
  }

  // 4. Create order document
  const orderRef = await addDoc(collection(db, 'orders'), {
    retailerId,
    retailerName: retailer.businessName,
    items:        enrichedItems,
    totalAmount:  orderTotal,
    status:       'pending',
    creditSnapshot: {
      limit:      retailer.creditLimit,
      usedBefore: retailer.creditUsed,
      usedAfter:  retailer.creditUsed + orderTotal,
    },
    adminNote:  '',
    createdAt:  serverTimestamp(),
    updatedAt:  serverTimestamp(),
  });

  // 5. Update retailer credit used
  await updateDoc(doc(db, 'retailers', retailerId), {
    creditUsed: retailer.creditUsed + orderTotal,
    updatedAt:  serverTimestamp(),
  });

  return { success: true, orderId: orderRef.id };
}

// ── Subscribe to retailer's orders (real-time) ────────────────────────────────
export function subscribeToMyOrders(
  retailerId: string,
  callback:   (orders: any[]) => void,
) {
  const q = query(
    collection(db, 'orders'),
    where('retailerId', '==', retailerId),
    orderBy('createdAt', 'desc'),
  );
  return onSnapshot(
    q,
    snap => {
      const orders = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      console.log('Orders updated:', orders.length);
      callback(orders);
    },
    error => {
      console.error('Orders subscription error:', error);
    }
  );
}

// ── Subscribe to retailer profile (real-time) ─────────────────────────────────
export function subscribeToRetailerProfile(
  retailerId: string,
  callback:   (profile: any) => void,
) {
  return onSnapshot(
    doc(db, 'retailers', retailerId),
    snap => {
      if (snap.exists()) {
        callback({ id: snap.id, ...snap.data() });
      }
    },
    error => console.error('Profile error:', error),
  );
}

// ── Subscribe to payments (real-time) ─────────────────────────────────────────
export function subscribeToPayments(
  retailerId: string,
  callback:   (payments: any[]) => void,
) {
  const q = query(
    collection(db, 'payments'),
    where('retailerId', '==', retailerId),
    orderBy('createdAt', 'desc'),
  );
  return onSnapshot(q, snap => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  }, error => console.error('Payments error:', error));
}

// ── Subscribe to products (real-time) ─────────────────────────────────────────
export function subscribeToProducts(
  category: string | undefined,
  callback: (products: any[]) => void,
) {
  const q = category && category !== 'all'
    ? query(
        collection(db, 'products'),
        where('isActive',  '==', true),
        where('category',  '==', category),
        orderBy('name'),
      )
    : query(
        collection(db, 'products'),
        where('isActive', '==', true),
        orderBy('name'),
      );

  return onSnapshot(q, snap => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  }, error => console.error('Products error:', error));
}