import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebase';

export default function Login() {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');
  const navigate = useNavigate();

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
    } catch {
      setError('Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight:      '100vh',
      background:     '#F8F8F6',
      display:        'flex',
      alignItems:     'center',
      justifyContent: 'center',
      padding:        24,
    }}>
      <div style={{ width: '100%', maxWidth: 400 }}>

        {/* Brand */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width:           56,
            height:          56,
            background:      '#1B5E20',
            borderRadius:    14,
            display:         'flex',
            alignItems:      'center',
            justifyContent:  'center',
            margin:          '0 auto 12px',
            color:           '#fff',
            fontFamily:      '"Playfair Display", serif',
            fontSize:        28,
          }}>
            A
          </div>
          <h1 style={{
            fontFamily: '"Playfair Display", serif',
            fontSize:   32,
            fontWeight: 400,
            color:      '#111111',
            margin:     0,
          }}>
            AgriDistro
          </h1>
          <p style={{
            fontFamily: '"Playfair Display", serif',
            fontStyle:  'italic',
            fontSize:   16,
            color:      '#1B5E20',
            margin:     '4px 0 0',
          }}>
            Admin Panel
          </p>
        </div>

        {/* Card */}
        <div style={{
          background:   '#FFFFFF',
          borderRadius: 14,
          padding:      28,
          border:       '0.5px solid rgba(0,0,0,0.08)',
        }}>
          <h2 style={{
            fontFamily: '"Playfair Display", serif',
            fontSize:   20,
            fontWeight: 400,
            color:      '#111111',
            margin:     '0 0 20px',
          }}>
            Sign in to <em style={{ color: '#1B5E20' }}>dashboard</em>
          </h2>

          <input
            type="email"
            placeholder="Admin email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              width:        '100%',
              padding:      '13px 14px',
              border:       '0.5px solid rgba(0,0,0,0.14)',
              borderRadius: 10,
              fontFamily:   '"Inter", sans-serif',
              fontSize:     14,
              color:        '#111111',
              outline:      'none',
              marginBottom: 10,
              boxSizing:    'border-box',
            }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            style={{
              width:        '100%',
              padding:      '13px 14px',
              border:       '0.5px solid rgba(0,0,0,0.14)',
              borderRadius: 10,
              fontFamily:   '"Inter", sans-serif',
              fontSize:     14,
              color:        '#111111',
              outline:      'none',
              marginBottom: 12,
              boxSizing:    'border-box',
            }}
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
            style={{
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
            }}
          >
            {loading ? 'Signing in...' : 'Sign In →'}
          </button>
        </div>
      </div>
    </div>
  );
}