import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { useProducts, useRetailerProfile } from '../hooks';
import { useCartStore } from '../store/cartStore';
import ProductCard from '../components/ProductCard';
import BottomNav from '../components/BottomNav';

const CATEGORIES = [
  { id: 'all',        label: 'All'        },
  { id: 'fertilizer', label: 'Fertilizer' },
  { id: 'pesticide',  label: 'Pesticide'  },
  { id: 'other',      label: 'Other'      },
];

export default function Home() {
  const [activeCat, setActiveCat] = useState('all');
  const [search,    setSearch]    = useState('');
  const navigate = useNavigate();

  const user = auth.currentUser;
  const { products, loading }        = useProducts(activeCat === 'all' ? undefined : activeCat);
  const { profile, availableCredit } = useRetailerProfile(user?.uid ?? '');
  const itemCount                    = useCartStore(s => s.itemCount());

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.company.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div style={{
      minHeight:   '100vh',
      background:  '#F8F8F6',
      paddingBottom: 80,
      maxWidth:    480,
      margin:      '0 auto',
    }}>

      {/* Header */}
      <div style={{ padding: '16px 16px 8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{
              fontFamily:    '"Inter", sans-serif',
              fontSize:      10,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color:         '#1B5E20',
              margin:        '0 0 4px',
            }}>
              / Good Morning /
            </p>
            <h2 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize:   22,
              fontWeight: 500,
              color:      '#111111',
              margin:     0,
            }}>
              Hey,{' '}
              <em style={{ color: '#1B5E20' }}>
                {profile?.ownerName?.split(' ')[0] ?? 'there'}!
              </em>
            </h2>
            <p style={{
              fontFamily: '"Inter", sans-serif',
              fontSize:   11,
              color:      '#999999',
              margin:     '2px 0 0',
            }}>
              Order your supplies here.
            </p>
          </div>
          <button
            onClick={() => navigate('/cart')}
            style={{
              width:      38,
              height:     38,
              background: '#FFFFFF',
              border:     '0.5px solid rgba(0,0,0,0.08)',
              borderRadius: 10,
              cursor:     'pointer',
              fontSize:   16,
              position:   'relative',
            }}
          >
            🛒
            {itemCount > 0 && (
              <span style={{
                position:   'absolute',
                top:        -4,
                right:      -4,
                background: '#1B5E20',
                color:      '#fff',
                borderRadius: 99,
                width:      16,
                height:     16,
                fontSize:   9,
                display:    'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: '"Inter", sans-serif',
                fontWeight: 500,
              }}>
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Credit Banner */}
      <div
        onClick={() => navigate('/credit')}
        style={{
          margin:         '0 16px 12px',
          background:     '#1B3A2D',
          borderRadius:   14,
          padding:        '12px 14px',
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          cursor:         'pointer',
        }}
      >
        <div>
          <p style={{
            fontFamily:    '"Inter", sans-serif',
            fontSize:      9,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color:         '#7aaa8e',
            margin:        '0 0 4px',
          }}>
            Available Credit
          </p>
          <p style={{
            fontFamily: '"Playfair Display", serif',
            fontSize:   22,
            color:      '#d4e8db',
            margin:     0,
          }}>
            ₹{availableCredit.toLocaleString('en-IN')}
          </p>
        </div>
        <div style={{
          background:   '#1B5E20',
          borderRadius: 7,
          padding:      '6px 12px',
          fontFamily:   '"Inter", sans-serif',
          fontSize:     10,
          color:        '#d4e8db',
        }}>
          View Ledger ↗
        </div>
      </div>

      {/* Search */}
      <div style={{
        margin:       '0 16px 10px',
        background:   '#FFFFFF',
        border:       '0.5px solid rgba(0,0,0,0.08)',
        borderRadius: 10,
        padding:      '0 12px',
        display:      'flex',
        alignItems:   'center',
        gap:          8,
      }}>
        <span style={{ fontSize: 14, color: '#999' }}>🔍</span>
        <input
          type="text"
          placeholder="Search products or companies..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            flex:       1,
            padding:    '10px 0',
            border:     'none',
            outline:    'none',
            fontFamily: '"Inter", sans-serif',
            fontSize:   13,
            color:      '#111111',
            background: 'transparent',
          }}
        />
      </div>

      {/* Categories */}
      <div style={{
        display:    'flex',
        gap:        6,
        padding:    '0 16px 10px',
        overflowX:  'auto',
      }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCat(cat.id)}
            style={{
              padding:      '5px 12px',
              borderRadius: 99,
              border:       activeCat === cat.id ? 'none' : '0.5px solid rgba(0,0,0,0.08)',
              background:   activeCat === cat.id ? '#1B5E20' : '#FFFFFF',
              color:        activeCat === cat.id ? '#FFFFFF' : '#555555',
              fontFamily:   '"Inter", sans-serif',
              fontSize:     11,
              cursor:       'pointer',
              whiteSpace:   'nowrap',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Section Header */}
      <div style={{
        display:        'flex',
        justifyContent: 'space-between',
        alignItems:     'baseline',
        padding:        '0 16px 8px',
      }}>
        <h3 style={{
          fontFamily: '"Playfair Display", serif',
          fontSize:   16,
          fontWeight: 400,
          color:      '#111111',
          margin:     0,
        }}>
          Popular{' '}
          <em style={{ color: '#1B5E20' }}>Products</em>
        </h3>
        <span style={{
          fontFamily: '"Inter", sans-serif',
          fontSize:   11,
          color:      '#1B5E20',
        }}>
          See All ›
        </span>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: '#1B5E20' }}>
          Loading...
        </div>
      ) : (
        <div style={{
          display:             'grid',
          gridTemplateColumns: '1fr 1fr',
          gap:                 10,
          padding:             '0 16px',
        }}>
          {filtered.map(item => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      )}

      <BottomNav />
    </div>
  );
}