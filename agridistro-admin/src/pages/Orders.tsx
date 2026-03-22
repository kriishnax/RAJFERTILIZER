import { useState } from 'react';
import TopBar from '../components/TopBar';
import StatusBadge from '../components/StatusBadge';
import { useAllOrders } from '../hooks';
import { updateOrderStatus } from '../services/adminService';

const FILTERS = ['all', 'pending', 'approved', 'dispatched', 'delivered', 'rejected'];

export default function Orders() {
  const [filter,   setFilter]   = useState('all');
  const [selected, setSelected] = useState<any>(null);
  const [note,     setNote]     = useState('');
  const [loading,  setLoading]  = useState(false);
  const { orders } = useAllOrders();

  const filtered = filter === 'all'
    ? orders
    : orders.filter(o => o.status === filter);

  const handleUpdate = async (status: string) => {
    if (!selected) return;
    setLoading(true);
    try {
      await updateOrderStatus(selected.id, status, note);
      setSelected({ ...selected, status });
      setNote('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ flex: 1, overflow: 'auto' }}>
      <TopBar title="Orders" subtitle="Manage incoming orders" />

      <div style={{ padding: 24, display: 'flex', gap: 16 }}>

        {/* Left — Order List */}
        <div style={{ flex: 1 }}>

          {/* Filter Chips */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding:      '5px 14px',
                  borderRadius: 99,
                  border:       filter === f ? 'none' : '0.5px solid rgba(0,0,0,0.08)',
                  background:   filter === f ? '#1B5E20' : '#FFFFFF',
                  color:        filter === f ? '#FFFFFF' : '#555555',
                  fontFamily:   '"Inter", sans-serif',
                  fontSize:     12,
                  cursor:       'pointer',
                  textTransform:'capitalize',
                }}
              >
                {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {/* Orders Table */}
          <div style={{
            background:   '#FFFFFF',
            borderRadius: 14,
            border:       '0.5px solid rgba(0,0,0,0.08)',
            overflow:     'hidden',
          }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#F8F8F6' }}>
                  {['Order ID', 'Retailer', 'Amount', 'Status', 'Date', 'Action'].map(h => (
                    <th key={h} style={{
                      padding:       '10px 16px',
                      textAlign:     'left',
                      fontFamily:    '"Inter", sans-serif',
                      fontSize:      11,
                      fontWeight:    400,
                      color:         '#999999',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      whiteSpace:    'nowrap',
                    }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((order, i) => (
                  <tr
                    key={order.id}
                    style={{
                      borderTop:  i > 0 ? '0.5px solid rgba(0,0,0,0.06)' : 'none',
                      background: selected?.id === order.id ? '#F0F7F0' : 'transparent',
                      cursor:     'pointer',
                    }}
                    onClick={() => { setSelected(order); setNote(''); }}
                  >
                    <td style={{
                      padding:    '12px 16px',
                      fontFamily: '"Inter", sans-serif',
                      fontSize:   12,
                      color:      '#999999',
                    }}>
                      #{order.id.slice(-6).toUpperCase()}
                    </td>
                    <td style={{
                      padding:    '12px 16px',
                      fontFamily: '"Playfair Display", serif',
                      fontSize:   14,
                      color:      '#111111',
                    }}>
                      {order.retailerName}
                    </td>
                    <td style={{
                      padding:    '12px 16px',
                      fontFamily: '"Playfair Display", serif',
                      fontSize:   14,
                      color:      '#1B5E20',
                      fontWeight: 500,
                    }}>
                      ₹{order.totalAmount?.toLocaleString('en-IN')}
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <StatusBadge status={order.status} />
                    </td>
                    <td style={{
                      padding:    '12px 16px',
                      fontFamily: '"Inter", sans-serif',
                      fontSize:   12,
                      color:      '#999999',
                    }}>
                      {order.createdAt?.toDate?.().toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'short',
                      }) ?? '—'}
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <button
                        onClick={e => { e.stopPropagation(); setSelected(order); }}
                        style={{
                          padding:      '4px 12px',
                          background:   '#1B3A2D',
                          color:        '#d4e8db',
                          border:       'none',
                          borderRadius: 6,
                          fontFamily:   '"Inter", sans-serif',
                          fontSize:     11,
                          cursor:       'pointer',
                        }}
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right — Order Detail Panel */}
        {selected && (
          <div style={{
            width:        320,
            background:   '#FFFFFF',
            borderRadius: 14,
            border:       '0.5px solid rgba(0,0,0,0.08)',
            padding:      20,
            height:       'fit-content',
            flexShrink:   0,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <h3 style={{
                fontFamily: '"Playfair Display", serif',
                fontSize:   16,
                fontWeight: 400,
                color:      '#111111',
                margin:     0,
              }}>
                Order <em style={{ color: '#1B5E20' }}>Detail</em>
              </h3>
              <button
                onClick={() => setSelected(null)}
                style={{
                  background: 'none',
                  border:     'none',
                  cursor:     'pointer',
                  color:      '#999999',
                  fontSize:   18,
                }}
              >
                ×
              </button>
            </div>

            {/* Info */}
            <div style={{ marginBottom: 12 }}>
              <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 11, color: '#999999', margin: '0 0 2px' }}>
                Retailer
              </p>
              <p style={{ fontFamily: '"Playfair Display", serif', fontSize: 15, color: '#111111', margin: 0 }}>
                {selected.retailerName}
              </p>
            </div>
            <div style={{ marginBottom: 12 }}>
              <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 11, color: '#999999', margin: '0 0 2px' }}>
                Order Total
              </p>
              <p style={{ fontFamily: '"Playfair Display", serif', fontSize: 20, color: '#1B5E20', fontWeight: 500, margin: 0 }}>
                ₹{selected.totalAmount?.toLocaleString('en-IN')}
              </p>
            </div>

            {/* Items */}
            <div style={{
              background:    '#F8F8F6',
              borderRadius:  8,
              padding:       10,
              marginBottom:  12,
            }}>
              {selected.items?.map((item: any, i: number) => (
                <div key={i} style={{
                  display:        'flex',
                  justifyContent: 'space-between',
                  padding:        '4px 0',
                  borderBottom:   i < selected.items.length - 1
                    ? '0.5px solid rgba(0,0,0,0.06)' : 'none',
                }}>
                  <span style={{ fontFamily: '"Inter", sans-serif', fontSize: 12, color: '#111111' }}>
                    {item.productName} x{item.quantity}
                  </span>
                  <span style={{ fontFamily: '"Playfair Display", serif', fontSize: 12, color: '#1B5E20' }}>
                    ₹{item.subtotal?.toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            {/* Note */}
            <textarea
              placeholder="Add note for retailer (optional)"
              value={note}
              onChange={e => setNote(e.target.value)}
              style={{
                width:        '100%',
                padding:      10,
                border:       '0.5px solid rgba(0,0,0,0.14)',
                borderRadius: 8,
                fontFamily:   '"Inter", sans-serif',
                fontSize:     12,
                color:        '#111111',
                outline:      'none',
                resize:       'none',
                height:       70,
                marginBottom: 12,
                boxSizing:    'border-box',
              }}
            />

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {selected.status === 'pending' && (
                <>
                  <button
                    onClick={() => handleUpdate('approved')}
                    disabled={loading}
                    style={{
                      padding:      10,
                      background:   '#1B3A2D',
                      color:        '#d4e8db',
                      border:       'none',
                      borderRadius: 8,
                      fontFamily:   '"Inter", sans-serif',
                      fontSize:     13,
                      cursor:       'pointer',
                    }}
                  >
                    ✓ Approve Order
                  </button>
                  <button
                    onClick={() => handleUpdate('rejected')}
                    disabled={loading}
                    style={{
                      padding:      10,
                      background:   '#FFEBEE',
                      color:        '#C62828',
                      border:       'none',
                      borderRadius: 8,
                      fontFamily:   '"Inter", sans-serif',
                      fontSize:     13,
                      cursor:       'pointer',
                    }}
                  >
                    ✗ Reject Order
                  </button>
                </>
              )}
              {selected.status === 'approved' && (
                <button
                  onClick={() => handleUpdate('dispatched')}
                  disabled={loading}
                  style={{
                    padding:      10,
                    background:   '#1B3A2D',
                    color:        '#d4e8db',
                    border:       'none',
                    borderRadius: 8,
                    fontFamily:   '"Inter", sans-serif',
                    fontSize:     13,
                    cursor:       'pointer',
                  }}
                >
                  🚚 Mark Dispatched
                </button>
              )}
              {selected.status === 'dispatched' && (
                <button
                  onClick={() => handleUpdate('delivered')}
                  disabled={loading}
                  style={{
                    padding:      10,
                    background:   '#1B3A2D',
                    color:        '#d4e8db',
                    border:       'none',
                    borderRadius: 8,
                    fontFamily:   '"Inter", sans-serif',
                    fontSize:     13,
                    cursor:       'pointer',
                  }}
                >
                  ✓ Mark Delivered
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}