import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { useRetailerProfile } from '../hooks';
import { useCartStore } from '../store/cartStore';
import { placeOrder } from '../services/orderService';
import BottomNav from '../components/BottomNav';

export default function Cart() {
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const navigate  = useNavigate();

  const user = auth.currentUser;
  const { items, updateQty, clearCart, total } = useCartStore();
  const { availableCredit } = useRetailerProfile(user?.uid ?? '');

  const orderTotal = total();
  const creditOk   = orderTotal <= availableCredit;
  const shortfall  = orderTotal - availableCredit;

  const handlePlaceOrder = async () => {
    if (!creditOk) return;
    setLoading(true);
    setError('');
    try {
      await placeOrder(
        user!.uid,
        items.map(i => ({ productId: i.productId, quantity: i.quantity })),
      );
      clearCart();
      navigate('/orders');
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div style={{
        minHeight:      '100vh',
        background:     '#F8F8F6',
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        justifyContent: 'center',
        padding:        40,
        maxWidth:       480,
        margin:         '0 auto',
      }}>
        <div style={{ fontSize: 48 }}>🛒</div>
        <h2 style={{
          fontFamily: '"Playfair Display", serif',
          fontSize:   28,
          fontWeight: 400,
          textAlign:  'center',
          color:      '#111111',
          margin:     '16px 0 8px',
        }}>
          Your cart is{' '}
          <em style={{ color: '#1B5E20' }}>empty</em>
        </h2>
        <p style={{
          fontFamily: '"Inter", sans-serif',
          fontSize:   13,
          color:      '#555555',
          textAlign:  'center',
          marginBottom: 24,
        }}>
          Add products from the catalog to place an order.
        </p>
        <button
          onClick={() => navigate('/')}
          style={{
            padding:      '12px 24px',
            background:   '#1B3A2D',
            color:        '#d4e8db',
            border:       'none',
            borderRadius: 10,
            fontFamily:   '"Inter", sans-serif',
            fontSize:     13,
            fontWeight:   500,
            cursor:       'pointer',
          }}
        >
          Browse Products →
        </button>
        <BottomNav />
      </div>
    );
  }

  return (
    <div style={{
      minHeight:     '100vh',
      background:    '#F8F8F6',
      paddingBottom: 120,
      maxWidth:      480,
      margin:        '0 auto',
    }}>

      {/* Header */}
      <div style={{
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'space-between',
        padding:        '16px 16px 8px',
      }}>
        <button
          onClick={() => navigate('/')}
          style={{ background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: '"Inter", sans-serif', fontSize: 13, color: '#1B5E20' }}
        >
          ← Back
        </button>
        <h2 style={{
          fontFamily: '"Playfair Display", serif',
          fontSize:   18,
          fontWeight: 400,
          color:      '#111111',
          margin:     0,
        }}>
          Your <em style={{ color: '#1B5E20' }}>Cart</em>
        </h2>
        <button
          onClick={clearCart}
          style={{ background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: '"Inter", sans-serif', fontSize: 12, color: '#C62828' }}
        >
          Clear All
        </button>
      </div>

      {/* Credit Status */}
      <div style={{
        margin:       '0 16px 8px',
        padding:      '8px 12px',
        borderRadius: 10,
        background:   creditOk ? '#E8F5E9' : '#FFEBEE',
        fontFamily:   '"Inter", sans-serif',
        fontSize:     12,
        color:        creditOk ? '#2E7D32' : '#C62828',
      }}>
        {creditOk
          ? `✓  Credit available: ₹${availableCredit.toLocaleString('en-IN')}`
          : `✗  Shortfall of ₹${shortfall.toLocaleString('en-IN')} — limit exceeded`
        }
      </div>

      {/* Items */}
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map(item => (
          <div key={item.productId} style={{
            background:   '#FFFFFF',
            borderRadius: 14,
            border:       '0.5px solid rgba(0,0,0,0.08)',
            padding:      12,
            display:      'flex',
            alignItems:   'center',
            gap:          12,
          }}>
            <div style={{ flex: 1 }}>
              <p style={{
                fontFamily: '"Playfair Display", serif',
                fontSize:   14,
                color:      '#111111',
                margin:     0,
              }}>
                {item.productName}
              </p>
              <p style={{
                fontFamily: '"Inter", sans-serif',
                fontSize:   11,
                color:      '#999999',
                margin:     '2px 0 4px',
              }}>
                {item.company}
              </p>
              <p style={{
                fontFamily: '"Inter", sans-serif',
                fontSize:   11,
                color:      '#555555',
                margin:     0,
              }}>
                ₹{item.pricePerUnit.toLocaleString('en-IN')} / unit
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button
                  onClick={() => updateQty(item.productId, item.quantity - 1)}
                  style={{
                    width: 26, height: 26, borderRadius: 7,
                    background: '#F8F8F6', border: '0.5px solid rgba(0,0,0,0.14)',
                    cursor: 'pointer', fontSize: 16,
                  }}
                >
                  −
                </button>
                <span style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize:   16,
                  color:      '#111111',
                  minWidth:   20,
                  textAlign:  'center',
                }}>
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQty(item.productId, item.quantity + 1)}
                  style={{
                    width: 26, height: 26, borderRadius: 7,
                    background: '#F8F8F6', border: '0.5px solid rgba(0,0,0,0.14)',
                    cursor: 'pointer', fontSize: 16,
                  }}
                >
                  +
                </button>
              </div>
              <span style={{
                fontFamily: '"Playfair Display", serif',
                fontSize:   14,
                fontWeight: 500,
                color:      '#1B5E20',
              }}>
                ₹{(item.pricePerUnit * item.quantity).toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        position:     'fixed',
        bottom:       58,
        left:         0,
        right:        0,
        background:   '#FFFFFF',
        borderTop:    '0.5px solid rgba(0,0,0,0.08)',
        padding:      16,
        maxWidth:     480,
        margin:       '0 auto',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontFamily: '"Inter", sans-serif', fontSize: 13, color: '#555555' }}>
            Order Total
          </span>
          <span style={{
            fontFamily: '"Playfair Display", serif',
            fontSize:   20,
            fontWeight: 500,
            color:      '#111111',
          }}>
            ₹{orderTotal.toLocaleString('en-IN')}
          </span>
        </div>

        {error && (
          <p style={{
            color: '#C62828', fontSize: 12,
            fontFamily: '"Inter", sans-serif', marginBottom: 8,
          }}>
            {error}
          </p>
        )}

        <button
          onClick={handlePlaceOrder}
          disabled={!creditOk || loading}
          style={{
            width:        '100%',
            padding:      14,
            background:   !creditOk || loading ? 'rgba(0,0,0,0.2)' : '#1B3A2D',
            color:        '#d4e8db',
            border:       'none',
            borderRadius: 10,
            fontFamily:   '"Inter", sans-serif',
            fontSize:     14,
            fontWeight:   500,
            cursor:       !creditOk || loading ? 'not-allowed' : 'pointer',
            letterSpacing:'0.04em',
          }}
        >
          {loading ? 'Placing Order...' : 'Place Order →'}
        </button>
      </div>

      <BottomNav />
    </div>
  );
}