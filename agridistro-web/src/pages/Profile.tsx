import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { useRetailerProfile } from '../hooks';
import BottomNav from '../components/BottomNav';

export default function Profile() {
  const navigate = useNavigate();
  const user = auth.currentUser;
  const { profile, loading } = useRetailerProfile(user?.uid ?? '');

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  return (
    <div style={{
      minHeight:     '100vh',
      background:    '#F8F8F6',
      paddingBottom: 80,
      maxWidth:      480,
      margin:        '0 auto',
    }}>

      {/* Header */}
      <div style={{ padding: '16px 16px 8px' }}>
        <p style={{
          fontFamily:    '"Inter", sans-serif',
          fontSize:      10,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color:         '#1B5E20',
          margin:        '0 0 4px',
        }}>
          / Your Profile /
        </p>
        <h2 style={{
          fontFamily: '"Playfair Display", serif',
          fontSize:   24,
          fontWeight: 400,
          color:      '#111111',
          margin:     0,
        }}>
          Account <em style={{ color: '#1B5E20' }}>Details</em>
        </h2>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: '#1B5E20' }}>
          Loading...
        </div>
      ) : (
        <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>

          {/* Avatar Card */}
          <div style={{
            background:     '#1B3A2D',
            borderRadius:   14,
            padding:        20,
            display:        'flex',
            alignItems:     'center',
            gap:            16,
          }}>
            <div style={{
              width:          56,
              height:         56,
              borderRadius:   99,
              background:     '#2E7D32',
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'center',
              fontFamily:     '"Playfair Display", serif',
              fontSize:       22,
              color:          '#d4e8db',
            }}>
              {profile?.ownerName?.charAt(0) ?? 'R'}
            </div>
            <div>
              <p style={{
                fontFamily: '"Playfair Display", serif',
                fontSize:   18,
                color:      '#d4e8db',
                margin:     0,
              }}>
                {profile?.ownerName ?? '—'}
              </p>
              <p style={{
                fontFamily: '"Inter", sans-serif',
                fontSize:   12,
                color:      '#7aaa8e',
                margin:     '2px 0 0',
              }}>
                {profile?.businessName ?? '—'}
              </p>
            </div>
          </div>

          {/* Info Card */}
          <div style={{
            background:   '#FFFFFF',
            borderRadius: 14,
            border:       '0.5px solid rgba(0,0,0,0.08)',
            overflow:     'hidden',
          }}>
            {[
              { label: 'Phone',   value: profile?.phone        ?? '—' },
              { label: 'Address', value: profile?.address      ?? '—' },
              { label: 'Credit Limit', value: `₹${(profile?.creditLimit ?? 0).toLocaleString('en-IN')}` },
            ].map(({ label, value }, idx, arr) => (
              <div key={label} style={{
                padding:      '12px 16px',
                borderBottom: idx < arr.length - 1
                  ? '0.5px solid rgba(0,0,0,0.08)'
                  : 'none',
              }}>
                <p style={{
                  fontFamily:    '"Inter", sans-serif',
                  fontSize:      10,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color:         '#999999',
                  margin:        '0 0 2px',
                }}>
                  {label}
                </p>
                <p style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize:   15,
                  color:      '#111111',
                  margin:     0,
                }}>
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            style={{
              width:        '100%',
              padding:      14,
              background:   '#FFEBEE',
              color:        '#C62828',
              border:       'none',
              borderRadius: 10,
              fontFamily:   '"Inter", sans-serif',
              fontSize:     14,
              fontWeight:   500,
              cursor:       'pointer',
              marginTop:    8,
            }}
          >
            Logout
          </button>
        </div>
      )}

      <BottomNav />
    </div>
  );
}