import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../services/firebase';

type Step = 'login' | 'register' | 'details';

export default function Login() {
  const [step,         setStep]         = useState<Step>('login');
  const [email,        setEmail]        = useState('');
  const [password,     setPassword]     = useState('');
  const [businessName, setBusinessName] = useState('');
  const [ownerName,    setOwnerName]    = useState('');
  const [phone,        setPhone]        = useState('');
  const [address,      setAddress]      = useState('');
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState('');
  const navigate = useNavigate();

  // ── Login ──────────────────────────────────────────────────────────────────
  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please enter email and password.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/');
    } catch (err: any) {
      setError('Invalid email or password. Try again.');
    } finally {
      setLoading(false);
    }
  };

  // ── Register Step 1 — create account ──────────────────────────────────────
  const handleRegister = async () => {
    if (!email || !password) {
      setError('Please enter email and password.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setStep('details');
    } catch (err: any) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  // ── Register Step 2 — save business details ────────────────────────────────
  const handleSaveDetails = async () => {
    if (!businessName || !ownerName || !phone) {
      setError('Please fill in all required fields.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const user = auth.currentUser!;
      await setDoc(doc(db, 'retailers', user.uid), {
        businessName,
        ownerName,
        phone,
        address,
        email,
        creditLimit: 0,
        creditUsed:  0,
        isActive:    false,
        createdAt:   serverTimestamp(),
        updatedAt:   serverTimestamp(),
      });
      navigate('/');
    } catch (err: any) {
      setError('Failed to save details. Try again.');
    } finally {
      setLoading(false);
    }
  };

  // ── Shared styles ──────────────────────────────────────────────────────────
  const inputStyle = {
    width:        '100%',
    padding:      '13px 14px',
    border:       '0.5px solid rgba(0,0,0,0.14)',
    borderRadius: 10,
    fontFamily:   '"Inter", sans-serif',
    fontSize:     14,
    color:        '#111111',
    outline:      'none',
    marginBottom: 10,
    boxSizing:    'border-box' as const,
    background:   '#FFFFFF',
  };

  const btnStyle = {
    width:         '100%',
    padding:       14,
    background:    loading ? '#555' : '#1B3A2D',
    color:         '#d4e8db',
    border:        'none',
    borderRadius:  10,
    fontFamily:    '"Inter", sans-serif',
    fontSize:      14,
    fontWeight:    500,
    cursor:        loading ? 'not-allowed' : 'pointer',
    letterSpacing: '0.04em',
    marginBottom:  12,
  };

  return (
    <div style={{
      minHeight:      '100vh',
      background:     '#F8F8F6',
      display:        'flex',
      flexDirection:  'column',
      justifyContent: 'center',
      padding:        '0 24px',
      maxWidth:       480,
      margin:         '0 auto',
    }}>

      {/* Brand */}
      <div style={{ marginBottom: 32 }}>
        <p style={{
          fontFamily:    '"Inter", sans-serif',
          fontSize:      10,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color:         '#1B5E20',
          marginBottom:  8,
        }}>
          / Welcome to /
        </p>
        <h1 style={{
          fontFamily: '"Playfair Display", serif',
          fontSize:   42,
          fontWeight: 400,
          color:      '#111111',
          margin:     0,
          lineHeight: 1.1,
        }}>
          AgriDistro
        </h1>
        <p style={{
          fontFamily: '"Playfair Display", serif',
          fontStyle:  'italic',
          fontSize:   20,
          color:      '#1B5E20',
          margin:     '4px 0 0',
        }}>
          Distribution, simplified.
        </p>
      </div>

      {/* ── LOGIN ── */}
      {step === 'login' && (
        <div style={{
          background:   '#FFFFFF',
          borderRadius: 14,
          padding:      24,
          border:       '0.5px solid rgba(0,0,0,0.08)',
        }}>
          <h2 style={{
            fontFamily: '"Playfair Display", serif',
            fontSize:   22,
            fontWeight: 400,
            color:      '#111111',
            margin:     '0 0 4px',
          }}>
            Sign in to
          </h2>
          <p style={{
            fontFamily: '"Playfair Display", serif',
            fontStyle:  'italic',
            fontSize:   22,
            color:      '#1B5E20',
            margin:     '0 0 20px',
          }}>
            your account
          </p>

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            style={inputStyle}
          />

          {error && (
            <p style={{
              color:        '#C62828',
              fontSize:     12,
              fontFamily:   '"Inter", sans-serif',
              marginBottom: 10,
            }}>
              {error}
            </p>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            style={btnStyle}
          >
            {loading ? 'Signing in...' : 'Sign In →'}
          </button>

          <button
            onClick={() => { setStep('register'); setError(''); }}
            style={{
              width:      '100%',
              background: 'none',
              border:     'none',
              fontFamily: '"Inter", sans-serif',
              fontSize:   12,
              color:      '#1B5E20',
              cursor:     'pointer',
            }}
          >
            New retailer? Register here
          </button>
        </div>
      )}

      {/* ── REGISTER STEP 1 ── */}
      {step === 'register' && (
        <div style={{
          background:   '#FFFFFF',
          borderRadius: 14,
          padding:      24,
          border:       '0.5px solid rgba(0,0,0,0.08)',
        }}>
          <h2 style={{
            fontFamily: '"Playfair Display", serif',
            fontSize:   22,
            fontWeight: 400,
            color:      '#111111',
            margin:     '0 0 4px',
          }}>
            Create
          </h2>
          <p style={{
            fontFamily: '"Playfair Display", serif',
            fontStyle:  'italic',
            fontSize:   22,
            color:      '#1B5E20',
            margin:     '0 0 20px',
          }}>
            your account
          </p>

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={inputStyle}
          />

          {error && (
            <p style={{
              color:        '#C62828',
              fontSize:     12,
              fontFamily:   '"Inter", sans-serif',
              marginBottom: 10,
            }}>
              {error}
            </p>
          )}

          <button
            onClick={handleRegister}
            disabled={loading}
            style={btnStyle}
          >
            {loading ? 'Creating...' : 'Continue →'}
          </button>

          <button
            onClick={() => { setStep('login'); setError(''); }}
            style={{
              width:      '100%',
              background: 'none',
              border:     'none',
              fontFamily: '"Inter", sans-serif',
              fontSize:   12,
              color:      '#1B5E20',
              cursor:     'pointer',
            }}
          >
            Already have an account? Sign in
          </button>
        </div>
      )}

      {/* ── REGISTER STEP 2 — Business Details ── */}
      {step === 'details' && (
        <div style={{
          background:   '#FFFFFF',
          borderRadius: 14,
          padding:      24,
          border:       '0.5px solid rgba(0,0,0,0.08)',
        }}>
          <h2 style={{
            fontFamily: '"Playfair Display", serif',
            fontSize:   22,
            fontWeight: 400,
            color:      '#111111',
            margin:     '0 0 4px',
          }}>
            Tell us about
          </h2>
          <p style={{
            fontFamily:  '"Playfair Display", serif',
            fontStyle:   'italic',
            fontSize:    22,
            color:       '#1B5E20',
            margin:      '0 0 6px',
          }}>
            your business
          </p>
          <p style={{
            fontFamily:   '"Inter", sans-serif',
            fontSize:     12,
            color:        '#999999',
            marginBottom: 20,
            lineHeight:   1.6,
          }}>
            This information will be shared with your distributor.
            Your account will be activated once approved.
          </p>

          <input
            type="text"
            placeholder="Business / Shop name *"
            value={businessName}
            onChange={e => setBusinessName(e.target.value)}
            style={inputStyle}
          />
          <input
            type="text"
            placeholder="Owner full name *"
            value={ownerName}
            onChange={e => setOwnerName(e.target.value)}
            style={inputStyle}
          />
          <input
            type="tel"
            placeholder="Mobile number *"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            style={inputStyle}
          />
          <input
            type="text"
            placeholder="Full address (optional)"
            value={address}
            onChange={e => setAddress(e.target.value)}
            style={{ ...inputStyle, marginBottom: 16 }}
          />

          {/* Info box */}
          <div style={{
            background:   '#E8F5E9',
            borderRadius: 8,
            padding:      '10px 12px',
            marginBottom: 16,
          }}>
            <p style={{
              fontFamily: '"Inter", sans-serif',
              fontSize:   11,
              color:      '#2E7D32',
              margin:     0,
              lineHeight: 1.6,
            }}>
              ℹ️ Your account will be reviewed by the distributor.
              You can browse products but orders will be enabled
              once your credit limit is set.
            </p>
          </div>

          {error && (
            <p style={{
              color:        '#C62828',
              fontSize:     12,
              fontFamily:   '"Inter", sans-serif',
              marginBottom: 10,
            }}>
              {error}
            </p>
          )}

          <button
            onClick={handleSaveDetails}
            disabled={loading}
            style={btnStyle}
          >
            {loading ? 'Saving...' : 'Complete Registration →'}
          </button>
        </div>
      )}

    </div>
  );
}