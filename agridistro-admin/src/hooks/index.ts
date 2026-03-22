import { useState, useEffect } from 'react';
import {
  subscribeToAllOrders,
  subscribeToAllRetailers,
  subscribeToAllProducts,
} from '../services/adminService';

export function useAllOrders() {
  const [orders,  setOrders]  = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeToAllOrders(data => {
      setOrders(data);
      setLoading(false);
    });
    return unsub;
  }, []);

  return { orders, loading };
}

export function useAllRetailers() {
  const [retailers, setRetailers] = useState<any[]>([]);
  const [loading,   setLoading]   = useState(true);

  useEffect(() => {
    const unsub = subscribeToAllRetailers(data => {
      setRetailers(data);
      setLoading(false);
    });
    return unsub;
  }, []);

  return { retailers, loading };
}

export function useAllProducts() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    const unsub = subscribeToAllProducts(data => {
      setProducts(data);
      setLoading(false);
    });
    return unsub;
  }, []);

  return { products, loading };
}