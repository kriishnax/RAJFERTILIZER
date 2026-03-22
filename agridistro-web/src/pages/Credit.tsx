import { auth } from '../services/firebase';
import { useRetailerProfile, usePayments } from '../hooks';
import BottomNav from '../components/BottomNav';

export default function Credit() {
  const user = auth.currentUser;
  const { profile, loading: profLoading } = useRetailerProfile(user?.uid ?? '');
  const { payments, loading: payLoading } = usePayments(user?.uid ?? '');

  const used  = profile?.creditUsed   ?? 0;
  const limit = profile?.creditLimit  ?? 0;
  const pct   = limit > 0 ? Math.min((used / limit) * 100, 100) : 0;
  const barColor = pct > 80 ? '#C62828' : pct > 60 ? '#E65100' : '#4CAF50';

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
          / Your Account /
        </p>
        <h2 style={{
          fontFamily: '"Playfair Display", serif',
          fontSize:   24,
          fontWeight: 400,
          color:      '#111111',
          margin:     0,
        }}>
          Credit{' '}
          <em style={{ color: '#1B5E20' }}>Balance</em>
        </h2>
        <p style={{
          fontFamily: '"Inter", sans-serif',
          fontSize:   11,
          color:      '#999999',
          margin:     '4px 0 0',
        }}>
          {profile?.businessName ?? ''}
        </p>
      </div>

      {/* Gauge Card */}
      {!profLoading && (
        <div style={{
          margin:       '0 16px 16px',
          background:   '#1B3A2D',
          borderRadius: 14,
          padding:      16,
        }}>
          <p style={{
            fontFamily:    '"Inter", sans-serif',
            fontSize:      9,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color:         '#7aaa8e',
            margin:        '0 0 10px',
          }}>
            / Credit Utilisation — {Math.round(pct)}% /
          </p>

          {/* Bar */}
          <div style={{
            background:   'rgba(255,255,255,0.12)',
            borderRadius: 99,
            height:       6,
            overflow:     'hidden',
            marginBottom: 14,
          }}>
            <div style={{
              width:        `${pct}%`,
              height:       '100%',
              background:   barColor,
              borderRadius: 99,
              transition:   'width 0.5s ease',
            }} />
          </div>

          {/* Numbers */}
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {[
              { label: 'Total Limit', value: limit },
              { label: 'Used',        value: used  },
              { label: 'Available',   value: limit - used },
            ].map(({ label, value }) => (
              <div key={label}>
                <p style={{
                  fontFamily:    '"Inter", sans-serif',
                  fontSize:      9,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color:         '#7aaa8e',
                  margin:        '0 0 2px',
                }}>
                  {label}
                </p>
                <p style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize:   16,
                  color:      '#d4e8db',
                  margin:     0,
                }}>
                  ₹{value.toLocaleString('en-IN')}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Payment History */}
      <h3 style={{
        fontFamily: '"Playfair Display", serif',
        fontSize:   16,
        fontWeight: 400,
        color:      '#111111',
        padding:    '0 16px',
        margin:     '0 0 8px',
      }}>
        Payment <em style={{ color: '#1B5E20' }}>History</em>
      </h3>

      {payLoading ? (
        <div style={{ textAlign: 'center', padding: 20, color: '#1B5E20' }}>
          Loading...
        </div>
      ) : payments.length === 0 ? (
        <p style={{
          fontFamily: '"Inter", sans-serif',
          fontSize:   13,
          color:      '#999999',
          textAlign:  'center',
          padding:    20,
        }}>
          No payments recorded yet.
        </p>
      ) : (
        <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column' }}>
          {payments.map(item => {
            const isCredit = item.amount > 0;
            const methodLabel: Record<string, string> = {
              cash:          'Cash Payment',
              upi:           'UPI Transfer',
              bank_transfer: 'Bank Transfer',
              cheque:        'Cheque Payment',
            };
            return (
              <div key={item.id} style={{
                display:       'flex',
                alignItems:    'center',
                gap:           12,
                padding:       '10px 0',
                borderBottom:  '0.5px solid rgba(0,0,0,0.08)',
              }}>
                <div style={{
                  width:        8,
                  height:       8,
                  borderRadius: 99,
                  background:   isCredit ? '#2E7D32' : '#C62828',
                  flexShrink:   0,
                }} />
                <div style={{ flex: 1 }}>
                  <p style={{
                    fontFamily: '"Playfair Display", serif',
                    fontSize:   13,
                    color:      '#111111',
                    margin:     0,
                  }}>
                    {methodLabel[item.method] ?? 'Payment'}
                  </p>
                  <p style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize:   10,
                    color:      '#999999',
                    margin:     '2px 0 0',
                  }}>
                    {item.createdAt?.toDate?.().toLocaleDateString('en-IN', {
                      day: 'numeric', month: 'short', year: 'numeric',
                    }) ?? '—'}
                  </p>
                </div>
                <span style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize:   14,
                  fontWeight: 500,
                  color:      isCredit ? '#2E7D32' : '#C62828',
                }}>
                  {isCredit ? '+' : '−'}₹{Math.abs(item.amount).toLocaleString('en-IN')}
                </span>
              </div>
            );
          })}
        </div>
      )}

      <BottomNav />
    </div>
  );
}