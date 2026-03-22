import { useEffect, useState } from 'react';
import TopBar from '../components/TopBar';
import { useAllOrders, useAllRetailers, useAllProducts } from '../hooks';

function KpiCard({
  label,
  value,
  sub,
  bg = '#FFFFFF',
}: {
  label: string;
  value: string;
  sub?:  string;
  bg?:   string;
}) {
  return (
    <div style={{
      background:   bg,
      borderRadius: 14,
      border:       '0.5px solid rgba(0,0,0,0.08)',
      padding:      '16px 20px',
    }}>
      <p style={{
        fontFamily:    '"Inter", sans-serif',
        fontSize:      10,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color:         '#999999',
        margin:        '0 0 8px',
      }}>
        {label}
      </p>
      <p style={{
        fontFamily: '"Playfair Display", serif',
        fontSize:   28,
        fontWeight: 400,
        color:      '#111111',
        margin:     0,
      }}>
        {value}
      </p>
      {sub && (
        <p style={{
          fontFamily: '"Inter", sans-serif',
          fontSize:   11,
          color:      '#999999',
          margin:     '4px 0 0',
        }}>
          {sub}
        </p>
      )}
    </div>
  );
}

export default function Dashboard() {
  const { orders,   loading: oLoad } = useAllOrders();
  const { retailers,loading: rLoad } = useAllRetailers();
  const { products, loading: pLoad } = useAllProducts();

  const pending   = orders.filter(o => o.status === 'pending').length;
  const revenue   = orders
    .filter(o => o.status !== 'rejected')
    .reduce((sum, o) => sum + (o.totalAmount ?? 0), 0);
  const lowStock  = products.filter(p =>
    p.stockQuantity <= (p.lowStockThreshold ?? 10)
  ).length;
  const activeR   = retailers.filter(r => r.isActive).length;
  const pendingR  = retailers.filter(r => !r.isActive).length;

  const recentOrders = orders.slice(0, 8);

  return (
    <div style={{ flex: 1, overflow: 'auto' }}>
      <TopBar
        title="Dashboard"
        subtitle="Welcome back, Distributor 👋"
      />

      <div style={{ padding: 24 }}>

        {/* KPI Grid */}
        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap:                 12,
          marginBottom:        24,
        }}>
          <KpiCard
            label="Monthly Revenue"
            value={`₹${(revenue / 100000).toFixed(1)}L`}
            sub="All non-rejected orders"
          />
          <KpiCard
            label="Pending Orders"
            value={String(pending)}
            sub="Awaiting approval"
            bg={pending > 0 ? '#FFF3E0' : '#FFFFFF'}
          />
          <KpiCard
            label="Active Retailers"
            value={String(activeR)}
            sub={`${pendingR} pending approval`}
          />
          <KpiCard
            label="Low Stock Items"
            value={String(lowStock)}
            sub="Below threshold"
            bg={lowStock > 0 ? '#FFEBEE' : '#FFFFFF'}
          />
        </div>

        {/* Recent Orders */}
        <div style={{
          background:   '#FFFFFF',
          borderRadius: 14,
          border:       '0.5px solid rgba(0,0,0,0.08)',
          overflow:     'hidden',
        }}>
          <div style={{
            padding:        '14px 20px',
            borderBottom:   '0.5px solid rgba(0,0,0,0.08)',
            display:        'flex',
            justifyContent: 'space-between',
            alignItems:     'center',
          }}>
            <h3 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize:   16,
              fontWeight: 400,
              color:      '#111111',
              margin:     0,
            }}>
              Recent <em style={{ color: '#1B5E20' }}>Orders</em>
            </h3>
          </div>

          {oLoad ? (
            <div style={{ padding: 24, textAlign: 'center', color: '#1B5E20' }}>
              Loading...
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#F8F8F6' }}>
                  {['Retailer', 'Amount', 'Status', 'Date'].map(h => (
                    <th key={h} style={{
                      padding:    '10px 20px',
                      textAlign:  'left',
                      fontFamily: '"Inter", sans-serif',
                      fontSize:   11,
                      fontWeight: 400,
                      color:      '#999999',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, i) => (
                  <tr key={order.id} style={{
                    borderTop: i > 0 ? '0.5px solid rgba(0,0,0,0.06)' : 'none',
                  }}>
                    <td style={{
                      padding:    '12px 20px',
                      fontFamily: '"Playfair Display", serif',
                      fontSize:   14,
                      color:      '#111111',
                    }}>
                      {order.retailerName}
                    </td>
                    <td style={{
                      padding:    '12px 20px',
                      fontFamily: '"Playfair Display", serif',
                      fontSize:   14,
                      color:      '#1B5E20',
                      fontWeight: 500,
                    }}>
                      ₹{order.totalAmount?.toLocaleString('en-IN')}
                    </td>
                    <td style={{ padding: '12px 20px' }}>
                      <span style={{
                        background: order.status === 'pending'    ? '#FFF3E0' :
                                    order.status === 'approved'   ? '#E8F5E9' :
                                    order.status === 'dispatched' ? '#E3F2FD' :
                                    order.status === 'delivered'  ? '#E8F5E9' :
                                    '#FFEBEE',
                        color:      order.status === 'pending'    ? '#E65100' :
                                    order.status === 'approved'   ? '#2E7D32' :
                                    order.status === 'dispatched' ? '#0D47A1' :
                                    order.status === 'delivered'  ? '#1B5E20' :
                                    '#C62828',
                        padding:      '3px 10px',
                        borderRadius: 99,
                        fontSize:     11,
                        fontFamily:   '"Inter", sans-serif',
                        fontWeight:   500,
                      }}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                    <td style={{
                      padding:    '12px 20px',
                      fontFamily: '"Inter", sans-serif',
                      fontSize:   12,
                      color:      '#999999',
                    }}>
                      {order.createdAt?.toDate?.().toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'short',
                      }) ?? '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Bottom Row */}
        <div style={{
          display:             'grid',
          gridTemplateColumns: '1fr 1fr',
          gap:                 12,
          marginTop:           24,
        }}>
          {/* Pending Retailers */}
          <div style={{
            background:   '#FFFFFF',
            borderRadius: 14,
            border:       '0.5px solid rgba(0,0,0,0.08)',
            padding:      16,
          }}>
            <h3 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize:   15,
              fontWeight: 400,
              color:      '#111111',
              margin:     '0 0 12px',
            }}>
              Pending <em style={{ color: '#1B5E20' }}>Approvals</em>
            </h3>
            {rLoad ? (
              <p style={{ color: '#1B5E20', fontSize: 12 }}>Loading...</p>
            ) : retailers.filter(r => !r.isActive).length === 0 ? (
              <p style={{
                fontFamily: '"Inter", sans-serif',
                fontSize:   12,
                color:      '#999999',
              }}>
                No pending approvals
              </p>
            ) : (
              retailers.filter(r => !r.isActive).map(r => (
                <div key={r.id} style={{
                  padding:      '8px 0',
                  borderBottom: '0.5px solid rgba(0,0,0,0.06)',
                }}>
                  <p style={{
                    fontFamily: '"Playfair Display", serif',
                    fontSize:   13,
                    color:      '#111111',
                    margin:     0,
                  }}>
                    {r.businessName}
                  </p>
                  <p style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize:   11,
                    color:      '#999999',
                    margin:     '2px 0 0',
                  }}>
                    {r.phone}
                  </p>
                </div>
              ))
            )}
          </div>

          {/* Low Stock */}
          <div style={{
            background:   '#FFFFFF',
            borderRadius: 14,
            border:       '0.5px solid rgba(0,0,0,0.08)',
            padding:      16,
          }}>
            <h3 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize:   15,
              fontWeight: 400,
              color:      '#111111',
              margin:     '0 0 12px',
            }}>
              Low <em style={{ color: '#C62828' }}>Stock</em>
            </h3>
            {pLoad ? (
              <p style={{ color: '#1B5E20', fontSize: 12 }}>Loading...</p>
            ) : products.filter(p =>
                p.stockQuantity <= (p.lowStockThreshold ?? 10)
              ).length === 0 ? (
              <p style={{
                fontFamily: '"Inter", sans-serif',
                fontSize:   12,
                color:      '#999999',
              }}>
                All products well stocked
              </p>
            ) : (
              products
                .filter(p => p.stockQuantity <= (p.lowStockThreshold ?? 10))
                .map(p => (
                  <div key={p.id} style={{
                    padding:      '8px 0',
                    borderBottom: '0.5px solid rgba(0,0,0,0.06)',
                    display:      'flex',
                    justifyContent: 'space-between',
                  }}>
                    <p style={{
                      fontFamily: '"Playfair Display", serif',
                      fontSize:   13,
                      color:      '#111111',
                      margin:     0,
                    }}>
                      {p.name}
                    </p>
                    <span style={{
                      fontFamily: '"Inter", sans-serif',
                      fontSize:   11,
                      color:      '#C62828',
                      fontWeight: 500,
                    }}>
                      {p.stockQuantity} left
                    </span>
                  </div>
                ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}