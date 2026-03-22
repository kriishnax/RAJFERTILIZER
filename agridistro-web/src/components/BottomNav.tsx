import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

const tabs = [
  { path: '/',        icon: '🏠', label: 'Home'    },
  { path: '/cart',    icon: '🛒', label: 'Cart'    },
  { path: '/orders',  icon: '📋', label: 'Orders'  },
  { path: '/credit',  icon: '💳', label: 'Credit'  },
  { path: '/profile', icon: '👤', label: 'Profile' },
];

export default function BottomNav() {
  const location  = useLocation();
  const itemCount = useCartStore(s => s.itemCount());

  return (
    <nav style={{
      position:        'fixed',
      bottom:          0,
      left:            0,
      right:           0,
      background:      '#FFFFFF',
      borderTop:       '0.5px solid rgba(0,0,0,0.08)',
      display:         'flex',
      zIndex:          100,
      paddingBottom:   'env(safe-area-inset-bottom)',
    }}>
      {tabs.map(tab => {
        const active = location.pathname === tab.path;
        return (
          <Link
            key={tab.path}
            to={tab.path}
            style={{
              flex:           1,
              display:        'flex',
              flexDirection:  'column',
              alignItems:     'center',
              padding:        '8px 0 6px',
              textDecoration: 'none',
              position:       'relative',
            }}
          >
            <div style={{
              width:           32,
              height:          32,
              borderRadius:    8,
              background:      active ? '#E8F5E9' : 'transparent',
              display:         'flex',
              alignItems:      'center',
              justifyContent:  'center',
              fontSize:        15,
              position:        'relative',
            }}>
              {tab.icon}
              {tab.path === '/cart' && itemCount > 0 && (
                <span style={{
                  position:        'absolute',
                  top:             -4,
                  right:           -4,
                  background:      '#1B5E20',
                  color:           '#fff',
                  borderRadius:    99,
                  width:           16,
                  height:          16,
                  fontSize:        9,
                  display:         'flex',
                  alignItems:      'center',
                  justifyContent:  'center',
                  fontFamily:      '"Inter", sans-serif',
                  fontWeight:      500,
                }}>
                  {itemCount}
                </span>
              )}
            </div>
            <span style={{
              fontSize:    9,
              fontFamily:  '"Inter", sans-serif',
              color:       active ? '#1B5E20' : '#999999',
              fontWeight:  active ? 500 : 400,
              marginTop:   2,
            }}>
              {tab.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}