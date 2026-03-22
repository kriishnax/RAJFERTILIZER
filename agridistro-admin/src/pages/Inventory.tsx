import { useState } from 'react';
import TopBar from '../components/TopBar';
import { useAllProducts } from '../hooks';
import { updateProduct } from '../services/adminService';

export default function Inventory() {
  const { products, loading } = useAllProducts();
  const [selected, setSelected] = useState<any>(null);
  const [adjQty,   setAdjQty]   = useState('');
  const [reason,   setReason]   = useState('manual_add');
  const [saving,   setSaving]   = useState(false);

  const handleAdjust = async () => {
    if (!selected || !adjQty) return;
    setSaving(true);
    try {
      const newQty = selected.stockQuantity + Number(adjQty);
      await updateProduct(selected.id, { stockQuantity: newQty });
      setSelected({ ...selected, stockQuantity: newQty });
      setAdjQty('');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ flex: 1, overflow: 'auto' }}>
      <TopBar title="Inventory" subtitle="Track and adjust stock levels" />

      <div style={{ padding: 24, display: 'flex', gap: 16 }}>

        {/* Product Stock Table */}
        <div style={{ flex: 1 }}>
          <div style={{
            background:   '#FFFFFF',
            borderRadius: 14,
            border:       '0.5px solid rgba(0,0,0,0.08)',
            overflow:     'hidden',
          }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#F8F8F6' }}>
                  {['Product', 'Category', 'Current Stock', 'Threshold', 'Status', 'Action'].map(h => (
                    <th key={h} style={{
                      padding:       '10px 16px',
                      textAlign:     'left',
                      fontFamily:    '"Inter", sans-serif',
                      fontSize:      11,
                      fontWeight:    400,
                      color:         '#999999',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} style={{
                      padding:   24,
                      textAlign: 'center',
                      color:     '#1B5E20',
                    }}>
                      Loading...
                    </td>
                  </tr>
                ) : products.map((p, i) => {
                  const isLow = p.stockQuantity <= (p.lowStockThreshold ?? 10);
                  return (
                    <tr
                      key={p.id}
                      onClick={() => { setSelected(p); setAdjQty(''); }}
                      style={{
                        borderTop:  i > 0 ? '0.5px solid rgba(0,0,0,0.06)' : 'none',
                        cursor:     'pointer',
                        background: selected?.id === p.id ? '#F0F7F0' : 'transparent',
                      }}
                    >
                      <td style={{
                        padding:    '12px 16px',
                        fontFamily: '"Playfair Display", serif',
                        fontSize:   14,
                        color:      '#111111',
                      }}>
                        {p.name}
                      </td>
                      <td style={{
                        padding:       '12px 16px',
                        fontFamily:    '"Inter", sans-serif',
                        fontSize:      12,
                        color:         '#555555',
                        textTransform: 'capitalize',
                      }}>
                        {p.category}
                      </td>
                      <td style={{
                        padding:    '12px 16px',
                        fontFamily: '"Playfair Display", serif',
                        fontSize:   16,
                        color:      isLow ? '#C62828' : '#111111',
                        fontWeight: isLow ? 500 : 400,
                      }}>
                        {p.stockQuantity}
                      </td>
                      <td style={{
                        padding:    '12px 16px',
                        fontFamily: '"Inter", sans-serif',
                        fontSize:   12,
                        color:      '#999999',
                      }}>
                        {p.lowStockThreshold ?? 10}
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{
                          background:   isLow ? '#FFEBEE' : '#E8F5E9',
                          color:        isLow ? '#C62828' : '#1B5E20',
                          padding:      '3px 10px',
                          borderRadius: 99,
                          fontSize:     11,
                          fontFamily:   '"Inter", sans-serif',
                          fontWeight:   500,
                        }}>
                          {isLow ? 'Low Stock' : 'In Stock'}
                        </span>
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <button
                          onClick={e => {
                            e.stopPropagation();
                            setSelected(p);
                            setAdjQty('');
                          }}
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
                          Adjust
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Adjust Panel */}
        {selected && (
          <div style={{
            width:        260,
            background:   '#FFFFFF',
            borderRadius: 14,
            border:       '0.5px solid rgba(0,0,0,0.08)',
            padding:      20,
            height:       'fit-content',
            flexShrink:   0,
          }}>
            <div style={{
              display:        'flex',
              justifyContent: 'space-between',
              marginBottom:   12,
            }}>
              <h3 style={{
                fontFamily: '"Playfair Display", serif',
                fontSize:   15,
                fontWeight: 400,
                color:      '#111111',
                margin:     0,
              }}>
                Adjust <em style={{ color: '#1B5E20' }}>Stock</em>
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

            <p style={{
              fontFamily: '"Playfair Display", serif',
              fontSize:   14,
              color:      '#111111',
              margin:     '0 0 4px',
            }}>
              {selected.name}
            </p>
            <p style={{
              fontFamily: '"Inter", sans-serif',
              fontSize:   12,
              color:      '#999999',
              margin:     '0 0 16px',
            }}>
              Current stock:{' '}
              <strong style={{ color: '#111111' }}>
                {selected.stockQuantity}
              </strong>
            </p>

            <p style={{
              fontFamily:    '"Inter", sans-serif',
              fontSize:      10,
              color:         '#999999',
              margin:        '0 0 6px',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}>
              Adjustment (+ to add, − to deduct)
            </p>

            <input
              type="number"
              placeholder="e.g. 50 or -10"
              value={adjQty}
              onChange={e => setAdjQty(e.target.value)}
              style={{
                width:        '100%',
                padding:      '10px 12px',
                border:       '0.5px solid rgba(0,0,0,0.14)',
                borderRadius: 8,
                fontFamily:   '"Inter", sans-serif',
                fontSize:     13,
                color:        '#111111',
                outline:      'none',
                marginBottom: 10,
                boxSizing:    'border-box',
              }}
            />

            <select
              value={reason}
              onChange={e => setReason(e.target.value)}
              style={{
                width:        '100%',
                padding:      '10px 12px',
                border:       '0.5px solid rgba(0,0,0,0.14)',
                borderRadius: 8,
                fontFamily:   '"Inter", sans-serif',
                fontSize:     13,
                color:        '#111111',
                outline:      'none',
                marginBottom: 14,
                boxSizing:    'border-box',
                cursor:       'pointer',
              }}
            >
              <option value="manual_add">Stock Received</option>
              <option value="damage">Damage / Loss</option>
              <option value="return">Customer Return</option>
              <option value="correction">Stock Correction</option>
            </select>

            {adjQty && (
              <div style={{
                background:   '#F8F8F6',
                borderRadius: 8,
                padding:      '8px 12px',
                marginBottom: 12,
              }}>
                <p style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize:   12,
                  color:      '#555555',
                  margin:     0,
                }}>
                  New stock:{' '}
                  <strong style={{ color: '#1B5E20' }}>
                    {selected.stockQuantity + Number(adjQty)}
                  </strong>
                </p>
              </div>
            )}

            <button
              onClick={handleAdjust}
              disabled={saving || !adjQty}
              style={{
                width:        '100%',
                padding:      10,
                background:   saving || !adjQty ? '#ccc' : '#1B3A2D',
                color:        '#d4e8db',
                border:       'none',
                borderRadius: 8,
                fontFamily:   '"Inter", sans-serif',
                fontSize:     13,
                cursor:       saving || !adjQty ? 'not-allowed' : 'pointer',
              }}
            >
              {saving ? 'Saving...' : 'Confirm Adjustment'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}