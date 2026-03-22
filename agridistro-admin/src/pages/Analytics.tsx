import TopBar from '../components/TopBar';
import { useAllOrders, useAllRetailers } from '../hooks';

export default function Analytics() {
  const { orders }    = useAllOrders();
  const { retailers } = useAllRetailers();

  const delivered = orders.filter(o => o.status === 'delivered');
  const totalRev  = delivered.reduce((s, o) => s + (o.totalAmount ?? 0), 0);
  const avgOrder  = delivered.length > 0
    ? totalRev / delivered.length
    : 0;

  // Top retailers by order value
  const retailerMap: Record<string, {
    name:  string;
    total: number;
    count: number;
  }> = {};

  orders
    .filter(o => o.status !== 'rejected')
    .forEach(o => {
      if (!retailerMap[o.retailerId]) {
        retailerMap[o.retailerId] = {
          name:  o.retailerName,
          total: 0,
          count: 0,
        };
      }
      retailerMap[o.retailerId].total += o.totalAmount ?? 0;
      retailerMap[o.retailerId].count += 1;
    });

  const topRetailers = Object.values(retailerMap)
    .sort((a, b) => b.total - a.total)
    .slice(0, 5);

  // Order status breakdown
  const statusCount: Record<string, number> = {};
  orders.forEach(o => {
    statusCount[o.status] = (statusCount[o.status] ?? 0) + 1;
  });

  const statusColors: Record<string, string> = {
    pending:    '#E65100',
    approved:   '#2E7D32',
    dispatched: '#0D47A1',
    delivered:  '#1B5E20',
    rejected:   '#C62828',
  };

  return (
    <div style={{ flex: 1, overflow: 'auto' }}>
      <TopBar
        title="Analytics"
        subtitle="Business performance overview"
      />

      <div style={{ padding: 24 }}>

        {/* KPI Row */}
        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap:                 12,
          marginBottom:        24,
        }}>
          {[
            {
              label: 'Total Revenue',
              value: `₹${(totalRev / 100000).toFixed(1)}L`,
              sub:   'Delivered orders only',
            },
            {
              label: 'Total Orders',
              value: String(orders.length),
              sub:   `${delivered.length} delivered`,
            },
            {
              label: 'Avg Order Value',
              value: `₹${Math.round(avgOrder).toLocaleString('en-IN')}`,
              sub:   'Per delivered order',
            },
          ].map(({ label, value, sub }) => (
            <div key={label} style={{
              background:   '#FFFFFF',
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
              <p style={{
                fontFamily: '"Inter", sans-serif',
                fontSize:   11,
                color:      '#999999',
                margin:     '4px 0 0',
              }}>
                {sub}
              </p>
            </div>
          ))}
        </div>

        <div style={{
          display:             'grid',
          gridTemplateColumns: '1fr 1fr',
          gap:                 16,
        }}>

          {/* Top Retailers */}
          <div style={{
            background:   '#FFFFFF',
            borderRadius: 14,
            border:       '0.5px solid rgba(0,0,0,0.08)',
            padding:      20,
          }}>
            <h3 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize:   16,
              fontWeight: 400,
              color:      '#111111',
              margin:     '0 0 16px',
            }}>
              Top <em style={{ color: '#1B5E20' }}>Retailers</em>
            </h3>
            {topRetailers.length === 0 ? (
              <p style={{
                fontFamily: '"Inter", sans-serif',
                fontSize:   12,
                color:      '#999999',
              }}>
                No data yet
              </p>
            ) : topRetailers.map((r, i) => (
              <div key={r.name} style={{
                display:      'flex',
                alignItems:   'center',
                gap:          12,
                padding:      '8px 0',
                borderBottom: i < topRetailers.length - 1
                  ? '0.5px solid rgba(0,0,0,0.06)'
                  : 'none',
              }}>
                <span style={{
                  width:           24,
                  height:          24,
                  borderRadius:    99,
                  background:      '#E8F5E9',
                  display:         'flex',
                  alignItems:      'center',
                  justifyContent:  'center',
                  fontFamily:      '"Playfair Display", serif',
                  fontSize:        12,
                  color:           '#1B5E20',
                  flexShrink:      0,
                }}>
                  {i + 1}
                </span>
                <div style={{ flex: 1 }}>
                  <p style={{
                    fontFamily: '"Playfair Display", serif',
                    fontSize:   13,
                    color:      '#111111',
                    margin:     0,
                  }}>
                    {r.name}
                  </p>
                  <p style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize:   11,
                    color:      '#999999',
                    margin:     '2px 0 0',
                  }}>
                    {r.count} orders
                  </p>
                </div>
                <span style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize:   14,
                  color:      '#1B5E20',
                  fontWeight: 500,
                }}>
                  ₹{r.total.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>

          {/* Order Status Breakdown */}
          <div style={{
            background:   '#FFFFFF',
            borderRadius: 14,
            border:       '0.5px solid rgba(0,0,0,0.08)',
            padding:      20,
          }}>
            <h3 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize:   16,
              fontWeight: 400,
              color:      '#111111',
              margin:     '0 0 16px',
            }}>
              Order <em style={{ color: '#1B5E20' }}>Breakdown</em>
            </h3>
            {Object.entries(statusCount).map(([status, count]) => (
              <div key={status} style={{
                display:      'flex',
                alignItems:   'center',
                gap:          10,
                marginBottom: 10,
              }}>
                <span style={{
                  textTransform: 'capitalize',
                  fontFamily:    '"Inter", sans-serif',
                  fontSize:      12,
                  color:         '#555555',
                  width:         80,
                  flexShrink:    0,
                }}>
                  {status}
                </span>
                <div style={{
                  flex:         1,
                  background:   '#F8F8F6',
                  borderRadius: 99,
                  height:       8,
                  overflow:     'hidden',
                }}>
                  <div style={{
                    width:        `${(count / orders.length) * 100}%`,
                    height:       '100%',
                    background:   statusColors[status] ?? '#999',
                    borderRadius: 99,
                    transition:   'width 0.5s ease',
                  }} />
                </div>
                <span style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize:   13,
                  color:      '#111111',
                  minWidth:   24,
                  textAlign:  'right',
                }}>
                  {count}
                </span>
              </div>
            ))}
            {orders.length === 0 && (
              <p style={{
                fontFamily: '"Inter", sans-serif',
                fontSize:   12,
                color:      '#999999',
              }}>
                No orders yet
              </p>
            )}
          </div>

          {/* Retailer Summary */}
          <div style={{
            background:   '#FFFFFF',
            borderRadius: 14,
            border:       '0.5px solid rgba(0,0,0,0.08)',
            padding:      20,
          }}>
            <h3 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize:   16,
              fontWeight: 400,
              color:      '#111111',
              margin:     '0 0 16px',
            }}>
              Retailer <em style={{ color: '#1B5E20' }}>Summary</em>
            </h3>
            {[
              {
                label: 'Total Retailers',
                value: retailers.length,
              },
              {
                label: 'Active Retailers',
                value: retailers.filter(r => r.isActive).length,
              },
              {
                label: 'Pending Approval',
                value: retailers.filter(r => !r.isActive).length,
              },
              {
                label: 'Total Outstanding',
                value: `₹${retailers
                  .reduce((s, r) => s + (r.creditUsed ?? 0), 0)
                  .toLocaleString('en-IN')}`,
              },
            ].map(({ label, value }) => (
              <div key={label} style={{
                display:        'flex',
                justifyContent: 'space-between',
                alignItems:     'center',
                padding:        '8px 0',
                borderBottom:   '0.5px solid rgba(0,0,0,0.06)',
              }}>
                <span style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize:   13,
                  color:      '#555555',
                }}>
                  {label}
                </span>
                <span style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize:   15,
                  color:      '#111111',
                  fontWeight: 500,
                }}>
                  {value}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}