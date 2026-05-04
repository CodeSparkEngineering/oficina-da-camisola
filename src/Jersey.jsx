export default function Jersey({ version, name = '', number = '', showPerso = false, shadow = true }) {
  if (!version) return null;
  const { primary, secondary, stripe, detail } = version;

  const isDark = (() => {
    const hex = primary.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 < 128;
  })();
  const inkColor = isDark ? '#ffffff' : '#0a0a0a';

  const stripes = [];
  if (stripe === 'vertical') {
    for (let i = 0; i < 6; i++) {
      stripes.push(<rect key={i} x={56 + i * 32} y="62" width="14" height="220" fill={secondary} opacity="0.95" />);
    }
  } else if (stripe === 'horizontal') {
    for (let i = 0; i < 5; i++) {
      stripes.push(<rect key={i} x="40" y={80 + i * 42} width="220" height="18" fill={secondary} opacity="0.95" />);
    }
  } else if (stripe === 'central') {
    stripes.push(<rect key="c" x="135" y="60" width="30" height="230" fill={secondary} opacity="0.95" />);
  } else if (stripe === 'check') {
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 7; col++) {
        if ((row + col) % 2 === 0) continue;
        stripes.push(<rect key={row + '-' + col} x={40 + col * 32} y={62 + row * 38} width="32" height="38" fill={secondary} opacity="0.85" />);
      }
    }
  }

  const vid = version.id || 'a';

  return (
    <svg viewBox="0 0 300 320" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <linearGradient id={`shade-${vid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id={`hi-${vid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.10" />
        </linearGradient>
        <clipPath id={`body-clip-${vid}`}>
          <path d="M 60 60 L 110 50 L 130 70 Q 150 80 170 70 L 190 50 L 240 60 L 270 100 L 250 130 L 235 120 L 235 290 Q 235 300 225 300 L 75 300 Q 65 300 65 290 L 65 120 L 50 130 L 30 100 Z" />
        </clipPath>
      </defs>

      {shadow && <ellipse cx="150" cy="310" rx="100" ry="6" fill="#000" opacity="0.4" />}

      <g>
        <path
          d="M 60 60 L 110 50 L 130 70 Q 150 80 170 70 L 190 50 L 240 60 L 270 100 L 250 130 L 235 120 L 235 290 Q 235 300 225 300 L 75 300 Q 65 300 65 290 L 65 120 L 50 130 L 30 100 Z"
          fill={primary} stroke="#000" strokeOpacity="0.15" strokeWidth="0.5"
        />
        <g clipPath={`url(#body-clip-${vid})`}>{stripes}</g>
        <rect x="30" y="100" width="20" height="6" fill={detail} clipPath={`url(#body-clip-${vid})`} />
        <rect x="250" y="100" width="20" height="6" fill={detail} clipPath={`url(#body-clip-${vid})`} />
        <rect x="65" y="290" width="170" height="3" fill={detail} clipPath={`url(#body-clip-${vid})`} />
        <path d="M 130 70 Q 150 80 170 70 L 165 75 Q 150 88 135 75 Z" fill={secondary} />
        <path d="M 130 70 L 150 95 L 170 70" fill="none" stroke={detail} strokeWidth="2.5" strokeLinecap="round" />
        <path
          d="M 60 60 L 110 50 L 130 70 Q 150 80 170 70 L 190 50 L 240 60 L 270 100 L 250 130 L 235 120 L 235 290 Q 235 300 225 300 L 75 300 Q 65 300 65 290 L 65 120 L 50 130 L 30 100 Z"
          fill={`url(#shade-${vid})`} opacity="0.6"
        />
        <path
          d="M 60 60 L 110 50 L 130 70 Q 150 80 170 70 L 190 50 L 240 60 L 270 100 L 250 130 L 235 120 L 235 290 Q 235 300 225 300 L 75 300 Q 65 300 65 290 L 65 120 L 50 130 L 30 100 Z"
          fill={`url(#hi-${vid})`}
        />
        <g transform="translate(180, 105)">
          <circle r="11" fill="none" stroke={detail} strokeWidth="1.5" opacity="0.85" />
          <text textAnchor="middle" dominantBaseline="central" fontFamily="'Bebas Neue', sans-serif" fontSize="11" fill={detail} fontWeight="700" letterSpacing="0.5">FC</text>
        </g>
        <g transform="translate(150, 175)" opacity="0.85">
          <rect x="-30" y="-4" width="60" height="8" fill={detail} opacity="0.4" rx="1" />
        </g>
        {showPerso && name && (
          <text x="150" y="155" textAnchor="middle" fontFamily="'Bebas Neue', sans-serif" fontSize="18" fill={inkColor} letterSpacing="2" fontWeight="700" style={{ textTransform: 'uppercase' }}>
            {name.slice(0, 12)}
          </text>
        )}
        {showPerso && number && (
          <text x="150" y="240" textAnchor="middle" fontFamily="'Bebas Neue', sans-serif" fontSize="80" fill={inkColor} fontWeight="700">
            {number.toString().slice(0, 2)}
          </text>
        )}
      </g>
    </svg>
  );
}
