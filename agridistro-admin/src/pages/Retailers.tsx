import { useState } from 'react';
import TopBar from '../components/TopBar';
import { useAllRetailers } from '../hooks';
import { updateRetailer, recordPayment } from '../services/adminService';

export default function Retailers() {
  const { retailers, loading } = useAllRetailers();
  const [selected,    setSelected]    = useState<any>(null);
  const [creditLimit, setCreditLimit] = useState('');
  const [payAmount,   setPayAmount]   = useState('');
  const [payMethod,   setPayMethod]   = useState('cash');
  const [payRef,      setPayRef]      = useState('');
  const [payNote,     setPayNote]     = useState('');
  const [saving,      setSaving]      = useState(false);
  const [tab,         setTab]         = useState<'details' | 'payment'>('details');

  const handleSaveCredit = async () => {
    if (!selected || !creditLimit) return;
    setSaving(true);
    try {
      await updateRetailer(selected.id, {
        creditLimit: Number(creditLimit),
        isActive:    true,
      });
      setSelected({ ...selected, creditLimit: Number(creditLimit), isActive: true });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async () => {
    if (!selected) return;
    await updateRetailer(selected.id, { isActive: !selected.isActive });
    setSelected({ ...selected, isActive: !selected.isActive });
  };

  const handleRecordPayment = async () => {
    if (!selected || !payAmount) return;
    setSaving(true);
    try {
      await recordPayment(
        selected.id,
        Number(payAmount),
        payMethod,
        payRef,
        payNote,
      );
      setPayAmount('');
      setPayRef('');
      setPayNote('');
      alert('Payment recorded successfully!');
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = {
    width:        '100%',
    padding:      '10px 12px',
    border:       '0.5px solid rgba(0,0,0,0.14)',
    borderRadius: 8,
    fontFamily:   '"Inter", sans-serif',
    fontSize:     13,
    color:        '#111111',
    outline:      'none',
    marginBottom: 10,
    boxSizing:    'border-box' as const,
  };

  return (
    <div style={{ flex: 1, overflow: 'auto' }}>
      <TopBar title="Retailers" subtitle="Manage retailer accounts and credit" />

      <div style={{ padding: 24, display: 'flex', gap: 16 }}>

        {/* Retailer List */}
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
                  {['Business', 'Owner', 'Phone', 'Credit Limit', 'Used', 'Available', 'Status'].map(h => (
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
                {loading ? (
                  <tr>
                    <td colSpan={7} style={{ padding: 24, textAlign: 'center', color: '#1B5E20' }}>
                      Loading...
                    </td>
                  </tr>
                ) : retailers.map((r, i) => (
                  <tr
                    key={r.id}
                    onClick={() => { setSelected(r); setCreditLimit(r.creditLimit ?? ''); setTab('details'); }}
                    style={{
                      borderTop:  i > 0 ? '0.5px solid rgba(0,0,0,0.06)' : 'none',
                      cursor:     'pointer',
                      background: selected?.id === r.id ? '#F0F7F0' : 'transparent',
                    }}
                  >
                    <td style={{ padding: '12px 16px', fontFamily: '"Playfair Display", serif', fontSize: 14, color: '#111111' }}>
                      {r.businessName}
                    </td>
                    <td style={{ padding: '12px 16px', fontFamily: '"Inter", sans-serif', fontSize: 12, color: '#555555' }}>
                      {r.ownerName}
                    </td>
                    <td style={{ padding: '12px 16px', fontFamily: '"Inter", sans-serif', fontSize: 12, color: '#555555' }}>
                      {r.phone}
                    </td>
                    <td style={{ padding: '12px 16px', fontFamily: '"Playfair Display", serif', fontSize: 13, color: '#111111' }}>
                      ₹{(r.creditLimit ?? 0).toLocaleString('en-IN')}
                    </td>
                    <td style={{ padding: '12px 16px', fontFamily: '"Playfair Display", serif', fontSize: 13, color: '#E65100' }}>
                      ₹{(r.creditUsed ?? 0).toLocaleString('en-IN')}
                    </td>
                    <td style={{ padding: '12px 16px', fontFamily: '"Playfair Display", serif', fontSize: 13, color: '#1B5E20' }}>
                      ₹{((r.creditLimit ?? 0) - (r.creditUsed ?? 0)).toLocaleString('en-IN')}
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{
                        background:   r.isActive ? '#E8F5E9' : '#FFF3E0',
                        color:        r.isActive ? '#1B5E20' : '#E65100',
                        padding:      '3px 10px',
                        borderRadius: 99,
                        fontSize:     11,
                        fontFamily:   '"Inter", sans-serif',
                        fontWeight:   500,
                      }}>
                        {r.isActive ? 'Active' : 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Retailer Detail Panel */}
        {selected && (
          <div style={{
            width:        300,
            background:   '#FFFFFF',
            borderRadius: 14,
            border:       '0.5px solid rgba(0,0,0,0.08)',
            padding:      20,
            height:       'fit-content',
            flexShrink:   0,
          }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <h3 style={{
                fontFamily: '"Playfair Display", serif',
                fontSize:   16,
                fontWeight: 400,
                color:      '#111111',
                margin:     0,
              }}>
                {selected.businessName}
              </h3>
              <button
                onClick={() => setSelected(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#999999', fontSize: 18 }}
              >
                ×
              </button>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
              {(['details', 'payment'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  style={{
                    flex:         1,
                    padding:      '6px 0',
                    background:   tab === t ? '#1B5E20' : '#F8F8F6',
                    color:        tab === t ? '#fff' : '#555555',
                    border:       'none',
                    borderRadius: 7,
                    fontFamily:   '"Inter", sans-serif',
                    fontSize:     12,
                    cursor:       'pointer',
                    textTransform:'capitalize',
                  }}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Details Tab */}
            {tab === 'details' && (
              <>
                {[
                  { label: 'Owner',   value: selected.ownerName   },
                  { label: 'Phone',   value: selected.phone       },
                  { label: 'Email',   value: selected.email       },
                  { label: 'Address', value: selected.address     },
                ].map(({ label, value }) => (
                  <div key={label} style={{ marginBottom: 10 }}>
                    <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 10, color: '#999999', margin: '0 0 2px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      {label}
                    </p>
                    <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 13, color: '#111111', margin: 0 }}>
                      {value ?? '—'}
                    </p>
                  </div>
                ))}

                <div style={{ height: '0.5px', background: 'rgba(0,0,0,0.08)', margin: '12px 0' }} />

                {/* Credit Limit */}
                <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 11, color: '#999999', margin: '0 0 6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Set Credit Limit
                </p>
                <input
                  type="number"
                  placeholder="e.g. 50000"
                  value={creditLimit}
                  onChange={e => setCreditLimit(e.target.value)}
                  style={inputStyle}
                />
                <button
                  onClick={handleSaveCredit}
                  disabled={saving}
                  style={{
                    width:        '100%',
                    padding:      10,
                    background:   '#1B3A2D',
                    color:        '#d4e8db',
                    border:       'none',
                    borderRadius: 8,
                    fontFamily:   '"Inter", sans-serif',
                    fontSize:     13,
                    cursor:       'pointer',
                    marginBottom: 8,
                  }}
                >
                  {saving ? 'Saving...' : 'Save & Activate'}
                </button>

                <button
                  onClick={handleToggleActive}
                  style={{
                    width:        '100%',
                    padding:      10,
                    background:   selected.isActive ? '#FFEBEE' : '#E8F5E9',
                    color:        selected.isActive ? '#C62828' : '#1B5E20',
                    border:       'none',
                    borderRadius: 8,
                    fontFamily:   '"Inter", sans-serif',
                    fontSize:     13,
                    cursor:       'pointer',
                  }}
                >
                  {selected.isActive ? 'Deactivate Account' : 'Activate Account'}
                </button>
              </>
            )}

            {/* Payment Tab */}
            {tab === 'payment' && (
              <>
                {/* Credit Summary */}
                <div style={{
                  background:   '#1B3A2D',
                  borderRadius: 10,
                  padding:      12,
                  marginBottom: 14,
                }}>
                  <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 10, color: '#7aaa8e', margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Outstanding Balance
                  </p>
                  <p style={{ fontFamily: '"Playfair Display", serif', fontSize: 22, color: '#d4e8db', margin: 0 }}>
                    ₹{(selected.creditUsed ?? 0).toLocaleString('en-IN')}
                  </p>
                </div>

                <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 11, color: '#999999', margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Record Payment
                </p>

                <input
                  type="number"
                  placeholder="Amount (₹)"
                  value={payAmount}
                  onChange={e => setPayAmount(e.target.value)}
                  style={inputStyle}
                />

                <select
                  value={payMethod}
                  onChange={e => setPayMethod(e.target.value)}
                  style={{ ...inputStyle, cursor: 'pointer' }}
                >
                  <option value="cash">Cash</option>
                  <option value="upi">UPI</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="cheque">Cheque</option>
                </select>

                <input
                  type="text"
                  placeholder="Reference No. (optional)"
                  value={payRef}
                  onChange={e => setPayRef(e.target.value)}
                  style={inputStyle}
                />

                <input
                  type="text"
                  placeholder="Note (optional)"
                  value={payNote}
                  onChange={e => setPayNote(e.target.value)}
                  style={inputStyle}
                />

                <button
                  onClick={handleRecordPayment}
                  disabled={saving || !payAmount}
                  style={{
                    width:        '100%',
                    padding:      10,
                    background:   saving || !payAmount ? '#ccc' : '#1B3A2D',
                    color:        '#d4e8db',
                    border:       'none',
                    borderRadius: 8,
                    fontFamily:   '"Inter", sans-serif',
                    fontSize:     13,
                    cursor:       saving || !payAmount ? 'not-allowed' : 'pointer',
                  }}
                >
                  {saving ? 'Recording...' : 'Record Payment'}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}