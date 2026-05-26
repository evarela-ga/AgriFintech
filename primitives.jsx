// Icons + shared primitives for BeefYield Capital
// All exported to window so they're available to other Babel scripts.

const { useState, useEffect, useMemo, useRef, useCallback } = React;

// ===== Icons (lineal, 1.5px stroke) =====
const I = ({ d, size = 18, stroke = 1.6, fill = 'none' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const Icon = {
  dashboard: (p) => <I {...p} d={['M3 13h8V3H3z','M13 21h8V11h-8z','M3 21h8v-6H3z','M13 9h8V3h-8z']} />,
  lote: (p) => <I {...p} d={['M4 7l8-4 8 4-8 4-8-4z','M4 12l8 4 8-4','M4 17l8 4 8-4']} />,
  cow: (p) => <I {...p} d={['M5 9c0-3 3-5 7-5s7 2 7 5','M5 9v3a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4V9','M9 13v3','M15 13v3','M3 6l2 3','M21 6l-2 3','M9 9h0','M15 9h0']} />,
  feedlot: (p) => <I {...p} d={['M3 21h18','M5 21V10l7-5 7 5v11','M9 21v-6h6v6','M9 11h6']} />,
  user: (p) => <I {...p} d={['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z','M4 20a8 8 0 0 1 16 0']} />,
  users: (p) => <I {...p} d={['M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z','M17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z','M3 20a6 6 0 0 1 12 0','M15 20a5 5 0 0 1 7 0']} />,
  token: (p) => <I {...p} d={['M12 2l8 4v8l-8 6-8-6V6z','M4 6l8 4 8-4','M12 10v12']} />,
  trend: (p) => <I {...p} d={['M3 17l6-6 4 4 8-9','M14 6h7v7']} />,
  alert: (p) => <I {...p} d={['M12 3l10 18H2z','M12 10v5','M12 18h.01']} />,
  doc: (p) => <I {...p} d={['M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z','M14 3v6h6','M8 13h8','M8 17h6']} />,
  shield: (p) => <I {...p} d={['M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6z','M9 12l2 2 4-4']} />,
  bell: (p) => <I {...p} d={['M6 8a6 6 0 1 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9z','M10 21a2 2 0 0 0 4 0']} />,
  ai: (p) => <I {...p} d={['M12 3v3','M12 18v3','M3 12h3','M18 12h3','M5 5l2 2','M17 17l2 2','M5 19l2-2','M17 7l2-2','M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z']} />,
  spark: (p) => <I {...p} d={['M12 3l1.6 5L19 9.4l-4 4 1 5.6L12 16.7 7.9 19l1-5.6L5 9.4 10.4 8z']} />,
  search: (p) => <I {...p} d={['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z','M21 21l-4.3-4.3']} />,
  cog: (p) => <I {...p} d={['M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z','M19 12l2 1-1 3-2-.5a7 7 0 0 1-1.5 1.5l.5 2-3 1-1-2a7 7 0 0 1-2 0l-1 2-3-1 .5-2A7 7 0 0 1 5 15.5L3 16l-1-3 2-1a7 7 0 0 1 0-2l-2-1 1-3 2 .5A7 7 0 0 1 8.5 5l-.5-2 3-1 1 2a7 7 0 0 1 2 0l1-2 3 1-.5 2A7 7 0 0 1 19 8.5L21 8l1 3z']} />,
  chevron: (p) => <I {...p} d="M9 6l6 6-6 6" />,
  chevronDown: (p) => <I {...p} d="M6 9l6 6 6-6" />,
  plus: (p) => <I {...p} d={['M12 5v14','M5 12h14']} />,
  check: (p) => <I {...p} d="M5 12l4 4L19 6" />,
  x: (p) => <I {...p} d={['M6 6l12 12','M18 6L6 18']} />,
  arrowRight: (p) => <I {...p} d={['M5 12h14','M13 5l7 7-7 7']} />,
  arrowUp: (p) => <I {...p} d={['M5 12l7-7 7 7','M12 19V5']} />,
  arrowDown: (p) => <I {...p} d={['M5 12l7 7 7-7','M12 5v14']} />,
  download: (p) => <I {...p} d={['M12 3v12','M7 10l5 5 5-5','M5 21h14']} />,
  filter: (p) => <I {...p} d={['M3 5h18','M6 12h12','M10 19h4']} />,
  pin: (p) => <I {...p} d={['M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z','M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z']} />,
  globe: (p) => <I {...p} d={['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z','M3 12h18','M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18']} />,
  scale: (p) => <I {...p} d={['M12 3v18','M5 7h14','M5 7L3 15a4 4 0 0 0 8 0z','M19 7l-2 8a4 4 0 0 0 8 0z']} />,
  pill: (p) => <I {...p} d={['M9 4L4 9a4 4 0 0 0 6 6l5-5a4 4 0 0 0-6-6z','M9 9l6 6']} />,
  truck: (p) => <I {...p} d={['M3 7h11v9H3z','M14 10h4l3 3v3h-7','M7 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z','M17 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z']} />,
  wrench: (p) => <I {...p} d="M14 4a4 4 0 0 0 5 5l-9 9-5-5z" />,
  flame: (p) => <I {...p} d="M12 3s4 4 4 9a4 4 0 0 1-8 0c0-2 2-3 2-5s2-4 2-4z" />,
  mail: (p) => <I {...p} d={['M3 5h18v14H3z','M3 5l9 7 9-7']} />,
  hash: (p) => <I {...p} d={['M9 3v18','M15 3v18','M3 9h18','M3 15h18']} />,
  dollar: (p) => <I {...p} d={['M12 3v18','M17 6H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H7']} />,
  menu: (p) => <I {...p} d={['M3 6h18','M3 12h18','M3 18h18']} />,
  send: (p) => <I {...p} d={['M22 2L11 13','M22 2l-7 20-4-9-9-4z']} />,
  sparkle: (p) => <I {...p} d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />,
  eye: (p) => <I {...p} d={['M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z','M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z']} />,
  play: (p) => <I {...p} d="M6 4l14 8-14 8z" />,
  logout: (p) => <I {...p} d={['M16 17l5-5-5-5','M21 12H9','M9 21H4V3h5']} />,
  wallet: (p) => <I {...p} d={['M3 8a2 2 0 0 1 2-2h14v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z','M3 8V6a2 2 0 0 1 2-2h12','M17 13h0']} />,
  calc: (p) => <I {...p} d={['M4 3h16v18H4z','M4 9h16','M9 14h0','M12 14h0','M15 14h0','M9 17h0','M12 17h0','M15 17h0']} />,
  pie: (p) => <I {...p} d={['M21 12a9 9 0 1 1-9-9v9z','M21 12c0-5-4-9-9-9']} />,
  bot: (p) => <I {...p} d={['M5 9h14v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z','M12 3v6','M9 14h0','M15 14h0','M2 13v3','M22 13v3']} />,
  fingerprint: (p) => <I {...p} d={['M6 11a6 6 0 0 1 12 0','M9 11v3a3 3 0 0 0 6 0','M12 11v4a6 6 0 0 1-3 5']} />,
  award: (p) => <I {...p} d={['M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10z','M8 13l-2 8 6-3 6 3-2-8']} />,
};

// ===== Charts (lightweight SVG) =====
function LineArea({ data, height = 180, color = '#00A878', area = true, valueKey = 'v', labelKey = 'x', yMin, yMax }) {
  const ref = useRef(null);
  const [w, setW] = useState(600);
  useEffect(() => {
    const ro = new ResizeObserver(entries => {
      for (const e of entries) setW(e.contentRect.width);
    });
    if (ref.current) ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  const padX = 12, padT = 10, padB = 22;
  const vs = data.map(d => d[valueKey]);
  const min = yMin !== undefined ? yMin : Math.min(...vs);
  const max = yMax !== undefined ? yMax : Math.max(...vs);
  const range = max - min || 1;
  const innerW = w - padX*2, innerH = height - padT - padB;
  const pts = data.map((d, i) => ({
    x: padX + (data.length === 1 ? innerW/2 : (i/(data.length-1)) * innerW),
    y: padT + innerH - ((d[valueKey] - min)/range) * innerH,
    label: d[labelKey], val: d[valueKey],
  }));
  const path = pts.map((p, i) => (i === 0 ? 'M' : 'L') + p.x + ' ' + p.y).join(' ');
  const areaPath = path + ` L${pts[pts.length-1].x} ${padT+innerH} L${pts[0].x} ${padT+innerH} Z`;
  return (
    <div ref={ref} className="chart-wrap">
      <svg width={w} height={height} style={{ display: 'block' }}>
        <defs>
          <linearGradient id="ga" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity=".18" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* grid */}
        {[0,1,2,3].map(i => {
          const y = padT + (innerH * i/3);
          return <line key={i} x1={padX} x2={w-padX} y1={y} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />;
        })}
        {area && <path d={areaPath} fill="url(#ga)" />}
        <path d={path} stroke={color} strokeWidth="2" fill="none" />
        {pts.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={data.length < 14 ? 2.6 : 0} fill={color} />
            {labelKey && i % Math.ceil(data.length/8) === 0 && (
              <text x={p.x} y={height - 6} textAnchor="middle" fontSize="10" fill="#8A8F95" fontFamily="JetBrains Mono">{p.label}</text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

function MultiLine({ data, height = 220, lines, labelKey = 'x' }) {
  const ref = useRef(null);
  const [w, setW] = useState(600);
  useEffect(() => {
    const ro = new ResizeObserver(es => es.forEach(e => setW(e.contentRect.width)));
    if (ref.current) ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  const padX = 16, padT = 14, padB = 26;
  const all = lines.flatMap(l => data.map(d => d[l.key]).filter(v => v != null));
  const min = Math.min(...all), max = Math.max(...all);
  const range = (max - min) || 1;
  const innerW = w - padX*2, innerH = height - padT - padB;
  return (
    <div ref={ref} className="chart-wrap">
      <svg width={w} height={height} style={{ display: 'block' }}>
        {[0,1,2,3].map(i => {
          const y = padT + (innerH * i/3);
          return <line key={i} x1={padX} x2={w-padX} y1={y} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />;
        })}
        {lines.map(l => {
          const pts = data.map((d, i) => {
            if (d[l.key] == null) return null;
            const x = padX + (i/(data.length-1)) * innerW;
            const y = padT + innerH - ((d[l.key] - min)/range) * innerH;
            return { x, y };
          }).filter(Boolean);
          if (pts.length === 0) return null;
          const path = pts.map((p, i) => (i === 0 ? 'M' : 'L') + p.x + ' ' + p.y).join(' ');
          return (
            <g key={l.key}>
              <path d={path} stroke={l.color} strokeWidth="2" fill="none" strokeDasharray={l.dashed ? '4 4' : ''} />
              {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="2.2" fill={l.color} />)}
            </g>
          );
        })}
        {data.map((d, i) => i % Math.ceil(data.length/7) === 0 && (
          <text key={i} x={padX + (i/(data.length-1)) * innerW} y={height - 6} textAnchor="middle" fontSize="10" fill="#8A8F95" fontFamily="JetBrains Mono">{d[labelKey]}</text>
        ))}
      </svg>
    </div>
  );
}

function BarPair({ data, height = 220, keys, labelKey = 'lote' }) {
  const ref = useRef(null);
  const [w, setW] = useState(600);
  useEffect(() => {
    const ro = new ResizeObserver(es => es.forEach(e => setW(e.contentRect.width)));
    if (ref.current) ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  const padX = 16, padT = 10, padB = 28;
  const max = Math.max(...data.flatMap(d => keys.map(k => d[k.key])));
  const innerW = w - padX*2, innerH = height - padT - padB;
  const bandW = innerW / data.length;
  const barW = (bandW - 12) / keys.length;
  return (
    <div ref={ref} className="chart-wrap">
      <svg width={w} height={height} style={{ display: 'block' }}>
        {[0,1,2,3].map(i => {
          const y = padT + (innerH * i/3);
          return <line key={i} x1={padX} x2={w-padX} y1={y} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />;
        })}
        {data.map((d, i) => {
          const x0 = padX + i*bandW + 6;
          return (
            <g key={i}>
              {keys.map((k, j) => {
                const h = (d[k.key]/max) * innerH;
                return <rect key={j} x={x0 + j*barW + j*2} y={padT + innerH - h} width={barW} height={h} rx="3" fill={k.color} />;
              })}
              <text x={x0 + bandW/2 - 6} y={height - 8} textAnchor="middle" fontSize="10" fill="#8A8F95" fontFamily="JetBrains Mono">{d[labelKey]}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Donut({ value, size = 96, color = '#00A878', track = '#E2E8F0', stroke = 10, label }) {
  const r = (size - stroke)/2;
  const c = 2 * Math.PI * r;
  const off = c - (value/100) * c;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <circle cx={size/2} cy={size/2} r={r} stroke={color} strokeWidth={stroke} fill="none"
          strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'Plus Jakarta Sans', fontSize: 18, fontWeight: 600 }}>{value}%</div>
        {label && <div style={{ fontSize: 10, color: '#8A8F95' }}>{label}</div>}
      </div>
    </div>
  );
}

function Spark({ data, color = '#00A878', height = 36 }) {
  const ref = useRef(null);
  const [w, setW] = useState(120);
  useEffect(() => {
    const ro = new ResizeObserver(es => es.forEach(e => setW(e.contentRect.width)));
    if (ref.current) ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  const min = Math.min(...data), max = Math.max(...data);
  const range = (max-min) || 1;
  const pts = data.map((v, i) => {
    const x = (i/(data.length-1)) * w;
    const y = height - 2 - ((v-min)/range) * (height-4);
    return [x, y];
  });
  const path = pts.map((p, i) => (i === 0 ? 'M' : 'L') + p[0] + ' ' + p[1]).join(' ');
  return (
    <div ref={ref} style={{ width: '100%', height }}>
      <svg width={w} height={height} style={{ display: 'block' }}>
        <path d={path} stroke={color} strokeWidth="1.6" fill="none" />
      </svg>
    </div>
  );
}

// Export everything
Object.assign(window, { Icon, LineArea, MultiLine, BarPair, Donut, Spark });
