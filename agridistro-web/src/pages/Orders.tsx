import { useState } from 'react';
import { auth } from '../services/firebase';
import { useMyOrders } from '../hooks';
import StatusBadge from '../components/StatusBadge';
import BottomNav from '../components/BottomNav';

const FILTERS = [
  { id: 'all',        label: 'All'        },
  { id: 'pending',    label: 'Pending'    },
  { id: 'approved',   label: 'Approved'   },
  { id: 'dispatched', label: 'Dispatched' },
  { id: 'delivered',  label: 'Delivered'  },
];

export default function Orders() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [expanded,     setExpanded]     = useState<string | null>(null);

  const user = auth.currentUser;
  console.log('Current user UID:', user?.uid);
  const { orders, loading } = useMyOrders(user?.uid ?? '');

  const filtered = activeFilter === 'all'
    ? orders
    : orders.filter(o => o.status === activeFilter);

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
          / Your Orders /
        </p>
        <h2 style={{
          fontFamily: '"Playfair Display", serif',
          fontSize:   24,
          fontWeight: 400,
          color:      '#111111',
          margin:     0,
        }}>
          Order <em style={{ color: '#1B5E20' }}>History</em>
        </h2>
      </div>

      {/* Filter Chips */}
      <div style={{
        display:    'flex',
        gap:        6,
        padding:    '0 16px 12px',
        overflowX:  'auto',
      }}>
        {FILTERS.map(f => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id)}
            style={{
              padding:      '5px 14px',
              borderRadius: 99,
              border:       activeFilter === f.id ? 'none' : '0.5px solid rgba(0,0,0,0.08)',
              background:   activeFilter === f.id ? '#1B5E20' : '#FFFFFF',
              color:        activeFilter === f.id ? '#FFFFFF' : '#555555',
              fontFamily:   '"Inter", sans-serif',
              fontSize:     11,
              cursor:       'pointer',
              whiteSpace:   'nowrap',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Orders */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: '#1B5E20' }}>
          Loading...
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ fontSize: 40 }}>📋</div>
          <h3 style={{
            fontFamily: '"Playfair Display", serif',
            fontSize:   22,
            fontWeight: 400,
            color:      '#111111',
            margin:     '12px 0 8px',
          }}>
            No <em style={{ color: '#1B5E20' }}>orders</em> yet
          </h3>
          <p style={{
            fontFamily: '"Inter", sans-serif',
            fontSize:   13,
            color:      '#999999',
          }}>
            Your orders will appear here once placed.
          </p>
        </div>
      ) : (
        <div style={{
          padding: '0 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}>
          {filtered.map(order => (
            <div key={order.id} style={{
              background:   '#FFFFFF',
              borderRadius: 14,
              border:       '0.5px solid rgba(0,0,0,0.08)',
              padding:      12,
            }}>
              {/* Top Row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <div>
                  <p style={{
                    fontFamily: '"Playfair Display", serif',
                    fontSize:   14,
                    fontWeight: 500,
                    color:      '#111111',
                    margin:     0,
                  }}>
                    Order #{order.id.slice(-6).toUpperCase()}
                  </p>
                  <p style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize:   10,
                    color:      '#999999',
                    margin:     '2px 0 0',
                  }}>
                    {order.createdAt?.toDate?.().toLocaleDateString('en-IN', {
                      day: 'numeric', month: 'short', year: 'numeric',
                    }) ?? '—'}
                  </p>
                </div>
                <StatusBadge status={order.status} />
              </div>

              {/* Amount */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize:   11,
                  color:      '#999999',
                }}>
                  Order Value
                </span>
                <span style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize:   18,
                  fontWeight: 500,
                  color:      '#111111',
                }}>
                  ₹{order.totalAmount?.toLocaleString('en-IN') ?? '—'}
                </span>
              </div>

              {/* Expanded */}
              {expanded === order.id && (
                <div style={{ marginTop: 12 }}>
                  <div style={{ height: '0.5px', background: 'rgba(0,0,0,0.08)', marginBottom: 8 }} />
                  {order.items?.map((item: any, idx: number) => (
                    <div key={idx} style={{
                      display:        'flex',
                      justifyContent: 'space-between',
                      padding:        '4px 0',
                    }}>
                      <span style={{
                        fontFamily: '"Inter", sans-serif',
                        fontSize:   12,
                        color:      '#111111',
                        flex:       1,
                      }}>
                        {item.productName}
                      </span>
                      <span style={{
                        fontFamily: '"Inter", sans-serif',
                        fontSize:   11,
                        color:      '#999999',
                        margin:     '0 8px',
                      }}>
                        x{item.quantity}
                      </span>
                      <span style={{
                        fontFamily: '"Playfair Display", serif',
                        fontSize:   13,
                        color:      '#1B5E20',
                      }}>
                        ₹{item.subtotal?.toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                  {order.adminNote ? (
                    <div style={{
                      marginTop:    8,
                      background:   '#E8F5E9',
                      borderRadius: 7,
                      padding:      '6px 10px',
                    }}>
                      <p style={{
                        fontFamily: '"Inter", sans-serif',
                        fontSize:   10,
                        color:      '#1B5E20',
                        margin:     '0 0 2px',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                      }}>
                        Note
                      </p>
                      <p style={{
                        fontFamily: '"Inter", sans-serif',
                        fontSize:   12,
                        color:      '#2E7D32',
                        margin:     0,
                      }}>
                        {order.adminNote}
                      </p>
                    </div>
                  ) : null}
                </div>
              )}

              {/* Toggle */}
              <button
                onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                style={{
                  width:      '100%',
                  background: 'none',
                  border:     'none',
                  cursor:     'pointer',
                  fontFamily: '"Inter", sans-serif',
                  fontSize:   11,
                  color:      '#1B5E20',
                  marginTop:  8,
                  padding:    0,
                }}
              >
                {expanded === order.id ? '↑ Less details' : '↓ View details'}
              </button>
            </div>
          ))}
        </div>
      )}

      <BottomNav />
    </div>
  );
}