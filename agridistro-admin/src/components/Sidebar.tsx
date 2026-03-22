import { Link, useLocation } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';

const NAV = [
  { path: '/',           icon: '📊', label: 'Dashboard'  },
  { path: '/orders',     icon: '📦', label: 'Orders'     },
  { path: '/products',   icon: '🌿', label: 'Products'   },
  { path: '/retailers',  icon: '👥', label: 'Retailers'  },
  { path: '/inventory',  icon: '🏭', label: 'Inventory'  },
  { path: '/analytics',  icon: '📈', label: 'Analytics'  },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  return (
    <div style={{
      width:          210,
      minHeight:      '100vh',
      background:     '#FFFFFF',
      borderRight:    '0.5px solid rgba(0,0,0,0.08)',
      display:        'flex',
      flexDirection:  'column',
      padding:        '16px 0',
      flexShrink:     0,
      position:       'sticky',
      top:            0,
      height:         '100vh',
    }}>

      {/* Logo */}
      <div style={{
        padding:      '0 16px 16px',
        borderBottom: '0.5px solid rgba(0,0,0,0.08)',
        marginBottom: 8,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width:           32,
            height:          32,
            background:      '#1B5E20',
            borderRadius:    8,
            display:         'flex',
            alignItems:      'center',
            justifyContent:  'center',
            color:           '#fff',
            fontFamily:      '"Playfair Display", serif',
            fontSize:        16,
            fontWeight:      500,
          }}>
            A
          </div>
          <span style={{
            fontFamily: '"Playfair Display", serif',
            fontSize:   16,
            fontWeight: 500,
            color:      '#111111',
          }}>
            AgriDistro
          </span>
        </div>
        <p style={{
          fontFamily:  '"Inter", sans-serif',
          fontSize:    10,
          color:       '#999999',
          margin:      '4px 0 0',
          paddingLeft: 40,
        }}>
          Admin Panel
        </p>
      </div>

      {/* Nav Label */}
      <p style={{
        fontFamily:    '"Inter", sans-serif',
        fontSize:      10,
        color:         '#999999',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        padding:       '8px 16px 4px',
      }}>
        Main Menu
      </p>

      {/* Nav Items */}
      {NAV.map(item => {
        const active = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            style={{
              display:        'flex',
              alignItems:     'center',
              gap:            9,
              padding:        '8px 16px',
              margin:         '1px 8px',
              borderRadius:   8,
              textDecoration: 'none',
              background:     active ? '#E8F5E9' : 'transparent',
              color:          active ? '#1B5E20' : '#555555',
              fontFamily:     '"Inter", sans-serif',
              fontSize:       13,
              fontWeight:     active ? 500 : 400,
            }}
          >
            <span style={{ fontSize: 14 }}>{item.icon}</span>
            {item.label}
          </Link>
        );
      })}

      {/* Bottom */}
      <div style={{
        marginTop:    'auto',
        padding:      '12px 12px 0',
        borderTop:    '0.5px solid rgba(0,0,0,0.08)',
      }}>
        <div style={{
          display:      'flex',
          alignItems:   'center',
          gap:          8,
          padding:      8,
          background:   '#F8F8F6',
          borderRadius: 10,
          marginBottom: 8,
        }}>
          <div style={{
            width:           32,
            height:          32,
            borderRadius:    99,
            background:      '#1B5E20',
            display:         'flex',
            alignItems:      'center',
            justifyContent:  'center',
            color:           '#fff',
            fontFamily:      '"Playfair Display", serif',
            fontSize:        14,
          }}>
            A
          </div>
          <div>
            <p style={{
              fontFamily: '"Inter", sans-serif',
              fontSize:   12,
              fontWeight: 500,
              color:      '#111111',
              margin:     0,
            }}>
              Admin
            </p>
            <p style={{
              fontFamily: '"Inter", sans-serif',
              fontSize:   10,
              color:      '#999999',
              margin:     0,
            }}>
              Distributor
            </p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          style={{
            width:        '100%',
            padding:      '8px 0',
            background:   '#FFEBEE',
            color:        '#C62828',
            border:       'none',
            borderRadius: 8,
            fontFamily:   '"Inter", sans-serif',
            fontSize:     12,
            cursor:       'pointer',
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}