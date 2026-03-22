interface Props { status: string }

const config: Record<string, { bg: string; color: string; label: string }> = {
  pending:    { bg: '#FFF3E0', color: '#E65100', label: 'Pending'    },
  approved:   { bg: '#E8F5E9', color: '#2E7D32', label: 'Approved'   },
  dispatched: { bg: '#E3F2FD', color: '#0D47A1', label: 'Dispatched' },
  delivered:  { bg: '#E8F5E9', color: '#1B5E20', label: 'Delivered'  },
  rejected:   { bg: '#FFEBEE', color: '#C62828', label: 'Rejected'   },
};

export default function StatusBadge({ status }: Props) {
  const s = config[status] ?? config.pending;
  return (
    <span style={{
      background:   s.bg,
      color:        s.color,
      padding:      '3px 10px',
      borderRadius: 99,
      fontSize:     11,
      fontFamily:   '"Inter", sans-serif',
      fontWeight:   500,
      whiteSpace:   'nowrap',
    }}>
      {s.label}
    </span>
  );
}