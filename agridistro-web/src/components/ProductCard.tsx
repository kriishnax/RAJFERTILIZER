import { useCartStore } from '../store/cartStore';

interface Props {
  item: any;
}

const CATEGORY_STYLE: Record<string, { bg: string; emoji: string }> = {
  fertilizer: { bg: '#E8F5E9', emoji: '🌿' },
  pesticide:  { bg: '#E3F2FD', emoji: '💧' },
  other:      { bg: '#FFF3E0', emoji: '🌱' },
};

export default function ProductCard({ item }: Props) {
  const addItem = useCartStore(s => s.addItem);
  const style   = CATEGORY_STYLE[item.category] ?? { bg: '#E8F5E9', emoji: '🌿' };

  return (
    <div style={{
      background:   '#FFFFFF',
      borderRadius: 14,
      border:       '0.5px solid rgba(0,0,0,0.08)',
      overflow:     'hidden',
      display:      'flex',
      flexDirection:'column',
    }}>
      {/* Image area */}
      <div style={{
        height:         80,
        background:     style.bg,
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        fontSize:       32,
      }}>
        {style.emoji}
      </div>

      {/* Info */}
      <div style={{ padding: '10px 12px' }}>
        <div style={{
          fontFamily:   '"Playfair Display", serif',
          fontSize:     14,
          color:        '#111111',
          whiteSpace:   'nowrap',
          overflow:     'hidden',
          textOverflow: 'ellipsis',
        }}>
          {item.name}
        </div>
        <div style={{
          fontFamily: '"Inter", sans-serif',
          fontSize:   11,
          color:      '#999999',
          marginTop:  2,
        }}>
          {item.company}
        </div>
        <div style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          marginTop:      8,
        }}>
          <span style={{
            fontFamily: '"Playfair Display", serif',
            fontSize:   15,
            fontWeight: 500,
            color:      '#1B5E20',
          }}>
            ₹{item.pricePerUnit.toLocaleString('en-IN')}
          </span>
          <button
            onClick={() => addItem({
              productId:    item.id,
              productName:  item.name,
              company:      item.company,
              pricePerUnit: item.pricePerUnit,
            }, 1)}
            style={{
              width:          28,
              height:         28,
              background:     '#1B5E20',
              border:         'none',
              borderRadius:   8,
              color:          '#fff',
              fontSize:       18,
              cursor:         'pointer',
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'center',
            }}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}