interface Props {
  title:    string;
  subtitle?: string;
}

export default function TopBar({ title, subtitle }: Props) {
  return (
    <div style={{
      padding:        '14px 24px',
      borderBottom:   '0.5px solid rgba(0,0,0,0.08)',
      background:     '#FFFFFF',
      display:        'flex',
      alignItems:     'center',
      justifyContent: 'space-between',
    }}>
      <div>
        <h1 style={{
          fontFamily: '"Playfair Display", serif',
          fontSize:   20,
          fontWeight: 400,
          color:      '#111111',
          margin:     0,
        }}>
          {title}
        </h1>
        {subtitle && (
          <p style={{
            fontFamily: '"Inter", sans-serif',
            fontSize:   12,
            color:      '#999999',
            margin:     '2px 0 0',
          }}>
            {subtitle}
          </p>
        )}
      </div>
      <div style={{
        fontFamily: '"Inter", sans-serif',
        fontSize:   12,
        color:      '#999999',
      }}>
        {new Date().toLocaleDateString('en-IN', {
          day:   'numeric',
          month: 'long',
          year:  'numeric',
        })}
      </div>
    </div>
  );
}