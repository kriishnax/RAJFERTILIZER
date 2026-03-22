import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './services/firebase';
import Login   from './pages/Login';
import Home    from './pages/Home';
import Cart    from './pages/Cart';
import Orders  from './pages/Orders';
import Credit  from './pages/Credit';
import Profile from './pages/Profile';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const [user,    setUser]    = useState<any>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  if (loading) return (
    <div style={{
      minHeight:      '100vh',
      display:        'flex',
      alignItems:     'center',
      justifyContent: 'center',
      fontFamily:     '"Playfair Display", serif',
      fontSize:       24,
      color:          '#1B5E20',
    }}>
      AgriDistro
    </div>
  );

  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={
        <PrivateRoute><Home /></PrivateRoute>
      } />
      <Route path="/cart" element={
        <PrivateRoute><Cart /></PrivateRoute>
      } />
      <Route path="/orders" element={
        <PrivateRoute><Orders /></PrivateRoute>
      } />
      <Route path="/credit" element={
        <PrivateRoute><Credit /></PrivateRoute>
      } />
      <Route path="/profile" element={
        <PrivateRoute><Profile /></PrivateRoute>
      } />
    </Routes>
  );
}