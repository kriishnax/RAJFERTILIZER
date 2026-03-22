import { useState, useEffect } from 'react';
import {
  subscribeToMyOrders,
  subscribeToRetailerProfile,
  subscribeToPayments,
  subscribeToProducts,
} from '../services/orderService';

export function useProducts(category?: string) {
  const [products, setProducts] = useState<any[]>([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    const unsub = subscribeToProducts(category, data => {
      setProducts(data);
      setLoading(false);
    });
    return unsub;
  }, [category]);

  return { products, loading };
}

export function useMyOrders(retailerId: string) {
  const [orders,  setOrders]  = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!retailerId) {
      console.log('useMyOrders: No retailer ID provided!');
      return;
    }
    console.log('useMyOrders: Fetching orders for retailerId:', retailerId);

    const unsub = subscribeToMyOrders(retailerId, data => {
      console.log('useMyOrders: Got', data.length, 'orders');
      setOrders(data);
      setLoading(false);
    });
    return unsub;
  }, [retailerId]);

  return { orders, loading };
}

export function useRetailerProfile(retailerId: string) {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!retailerId) return;
    const unsub = subscribeToRetailerProfile(retailerId, data => {
      setProfile(data);
      setLoading(false);
    });
    return unsub;
  }, [retailerId]);

  const availableCredit = profile
    ? profile.creditLimit - profile.creditUsed
    : 0;

  return { profile, availableCredit, loading };
}

export function usePayments(retailerId: string) {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    if (!retailerId) {
      console.log('usePayments: No retailer ID!');
      return;
    }
    console.log('usePayments: Fetching payments for:', retailerId);

    const unsub = subscribeToPayments(retailerId, data => {
      console.log('usePayments: Got', data.length, 'payments');
      setPayments(data);
      setLoading(false);
    });
    return unsub;
  }, [retailerId]);

  return { payments, loading };
}