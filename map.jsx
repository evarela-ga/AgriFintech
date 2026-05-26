// Interactive Operations Map — adapts per role.
// Pure SVG Argentina outline + interactive pins, layers, side panel, AgroAI search.

// ============== DATA ==============
const MAP_DATA = {
  feedlots: [
    { id: 'FL-COR', name: 'Feedlot Campo Amigo Córdoba', city: 'Villa María, Córdoba', x: 280, y: 220, capacity: 1800, occupancy: 1485, lotes: 3, status: 'Operativo', sanidad: 98, infra: 96, trust: 94, alerts: 0, rentProy: 19.1, operador: 'Campo Amigo' },
    { id: 'FL-SFE', name: 'Feedlot AgroComex Santa Fe', city: 'Rafaela, Santa Fe', x: 310, y: 200, capacity: 1200, occupancy: 980, lotes: 2, status: 'Operativo', sanidad: 94, infra: 92, trust: 91, alerts: 1, rentProy: 18.6, operador: 'AgroComex' },
    { id: 'FL-BUE', name: 'Feedlot Asociado Buenos Aires Oeste', city: 'Pergamino, Buenos Aires', x: 340, y: 260, capacity: 1500, occupancy: 1210, lotes: 2, status: 'Operativo', sanidad: 91, infra: 88, trust: 87, alerts: 1, rentProy: 17.4, operador: 'AgroComex' },
  ],
  origins: [
    { id: 'OR-1', name: 'Establecimiento El Yacaré', city: 'Tandil, BA', x: 360, y: 305, head: 320, breed: 'Angus' },
    { id: 'OR-2', name: 'Estancia San Camilo', city: 'La Pampa', x: 270, y: 295, head: 280, breed: 'Hereford' },
    { id: 'OR-3', name: 'Cabaña La Tradición', city: 'Río Cuarto, Cba.', x: 265, y: 235, head: 410, breed: 'Brangus' },
  ],
  frigorificos: [
    { id: 'FR-CBA', name: 'Frigorífico Córdoba Export', city: 'Córdoba Cap.', x: 285, y: 215, type: 'Export', habilitado: 'UE · China' },
    { id: 'FR-SFE', name: 'Frigorífico Santa Fe Premium', city: 'Rosario, SF', x: 320, y: 230, type: 'Premium', habilitado: 'UE · Brasil' },
  ],
  ports: [
    { id: 'PT-ROS', name: 'Puerto de Rosario', city: 'Rosario', x: 325, y: 235, vol: 142, destinos: 'China · UE' },
    { id: 'PT-BUE', name: 'Puerto de Buenos Aires', city: 'CABA', x: 365, y: 275, vol: 86, destinos: 'UE · Medio Oriente' },
  ],
  routes: [
    { id: 'R1', from: [360, 305], via: [340, 260], to: [320, 230], label: 'BYC-001: origen → feedlot → frigorífico', color: '#00C896', dashed: false, active: true },
    { id: 'R2', from: [320, 230], to: [325, 235], label: 'Frigorífico → Puerto Rosario', color: '#38BDF8', dashed: false, active: true },
    { id: 'R3', from: [325, 235], to: [410, 130], label: 'Exportación → China', color: '#7C3AED', dashed: true, active: true },
  ],
  alerts: [
    { id: 'AL-1', x: 340, y: 260, type: 'Operativa', text: 'OT-235 vencida · sensor silo 3' },
    { id: 'AL-2', x: 310, y: 200, type: 'Costos', text: 'Suba 11% maíz en zona' },
  ],
  opportunities: [
    { id: 'BYC-002', x: 312, y: 202, name: 'Lote Novillito Exportación 002', feedlot: 'Santa Fe Centro', funding: 64, yield: 21.0, risk: 'Moderado', destino: 'China' },
    { id: 'BYC-006', x: 342, y: 262, name: 'Lote Angus Mediano 006', feedlot: 'Buenos Aires Oeste', funding: 27, yield: 18.4, risk: 'Moderado', destino: 'Mercado interno' },
  ],
};

const MAP_KPIS = {
  admin: [
    { l: 'Feedlots operativos', v: '3', sub: '4.500 cab. capacidad', icon: 'feedlot' },
    { l: 'Lotes geo-localizados', v: '9', sub: 'Trazabilidad on-chain', icon: 'lote' },
    { l: 'Capital administrado', v: 'USD 2,4M', sub: '76,7% tokenizado', icon: 'dollar', delta: 12.4 },
    { l: 'Alertas territoriales', v: '2', sub: 'Operativa + costos', icon: 'alert' },
    { l: 'Exportaciones activas', v: '2', sub: 'UE · China', icon: 'globe' },
    { l: 'Trazabilidad validada', v: '87%', sub: 'Documentos firmados', icon: 'shield', delta: 4.1 },
  ],
  investor: [
    { l: 'Mis activos en mapa', v: '3', sub: '3 feedlots distintos', icon: 'lote' },
    { l: 'Capital invertido', v: 'USD 24,8k', sub: '+10,6% valor actual', icon: 'dollar' },
    { l: 'Próxima liquidación', v: '04 jun', sub: 'BYC-005 · USD 4.090', icon: 'check' },
    { l: 'Confianza promedio', v: '92/100', sub: 'Muy alta', icon: 'shield' },
    { l: 'Destinos de exportación', v: '2', sub: 'UE · China', icon: 'globe' },
  ],
  operator: [
    { l: 'Corrales activos', v: '12', sub: '6 bajo tu turno', icon: 'feedlot' },
    { l: 'Tareas vencidas', v: '0', sub: 'Buen ritmo', icon: 'check' },
    { l: 'Animales observados', v: '3', sub: 'Corral C-08 + C-12', icon: 'cow' },
    { l: 'Cobertura sensores', v: '94%', sub: '2 fuera de línea', icon: 'spark' },
  ],
  maintenance: [
    { l: 'Activos críticos', v: '4', sub: '1 vencido · 3 en curso', icon: 'wrench' },
    { l: 'OTs abiertas', v: '5', sub: '2 alta prioridad', icon: 'wrench' },
    { l: 'Sensores en línea', v: '11/12', sub: 'Silo 3 desconectado', icon: 'spark' },
    { l: 'Preventivo esta semana', v: '4', sub: 'Calibración + revisión', icon: 'cog' },
  ],
};

const ROLE_TITLES = {
  admin: { eyebrow: 'Mapa Estratégico del Ecosistema', title: 'Centro de control geográfico', sub: 'Toda la operación distribuida en territorio: feedlots, lotes, capital, rutas, exportaciones y trazabilidad.' },
  investor: { eyebrow: 'Mapa de Mis Activos', title: '¿Dónde está tu inversión, hoy?', sub: 'Cada activo tiene ubicación, evidencia y trazabilidad on-chain. Mirá la ruta hasta el frigorífico y el destino exportador.' },
  operator: { eyebrow: 'Mapa Operativo Feedlot', title: 'Tu feedlot en tiempo real', sub: 'Corrales, tareas, incidencias, animales observados y estado de sensores. Priorizá tu recorrido del turno.' },
  maintenance: { eyebrow: 'Mapa de Infraestructura', title: 'Salud de equipos y activos físicos', sub: 'Bebederos, comederos, balanzas, sensores, alambrados. Riesgo operativo identificado por zona.' },
};

const LAYER_DEFS = {
  admin: [
    { id: 'feedlots', label: 'Feedlots', color: '#00A878', default: true },
    { id: 'origins', label: 'Origen animales', color: '#7C3AED', default: false },
    { id: 'routes', label: 'Rutas logísticas', color: '#38BDF8', default: true },
    { id: 'frigorificos', label: 'Frigoríficos', color: '#F5A524', default: true },
    { id: 'ports', label: 'Puertos / export', color: '#7C3AED', default: true },
    { id: 'opportunities', label: 'Oportunidades', color: '#F5A524', default: true },
    { id: 'alerts', label: 'Alertas', color: '#EF4444', default: true },
    { id: 'heatmap', label: 'Heatmap rentabilidad', color: '#00C896', default: false },
  ],
  investor: [
    { id: 'feedlots', label: 'Mis feedlots', color: '#00A878', default: true },
    { id: 'origins', label: 'Origen del animal', color: '#7C3AED', default: true },
    { id: 'routes', label: 'Ruta del lote', color: '#38BDF8', default: true },
    { id: 'frigorificos', label: 'Frigoríficos', color: '#F5A524', default: true },
    { id: 'ports', label: 'Destinos de exportación', color: '#7C3AED', default: true },
    { id: 'opportunities', label: 'Oportunidades cercanas', color: '#F5A524', default: false },
    { id: 'confidence', label: 'Índice de confianza', color: '#00C896', default: true },
  ],
  operator: [
    { id: 'corrales', label: 'Corrales', color: '#00A878', default: true },
    { id: 'alerts', label: 'Alertas operativas', color: '#EF4444', default: true },
    { id: 'sensors', label: 'Sensores', color: '#38BDF8', default: true },
    { id: 'tasks', label: 'Tareas del día', color: '#F5A524', default: true },
  ],
  maintenance: [
    { id: 'infra', label: 'Infraestructura', color: '#00A878', default: true },
    { id: 'sensors', label: 'Sensores', color: '#38BDF8', default: true },
    { id: 'orders', label: 'Órdenes de trabajo', color: '#F5A524', default: true },
    { id: 'critical', label: 'Activos críticos', color: '#EF4444', default: true },
  ],
};

// ============== MAIN COMPONENT ==============
function OperationsMap({ role, goView }) {
  const titles = ROLE_TITLES[role];
  const kpis = MAP_KPIS[role] || MAP_KPIS.admin;
  const layerDefs = LAYER_DEFS[role] || LAYER_DEFS.admin;

  const [layers, setLayers] = useState(() => {
    const init = {};
    layerDefs.forEach(l => { init[l.id] = l.default; });
    return init;
  });
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null); // { kind, data }
  const [aiQuery, setAiQuery] = useState('');
  const [aiResp, setAiResp] = useState(null);

  const toggleLayer = (id) => setLayers(l => ({ ...l, [id]: !l[id] }));

  const isOperatorOrMaintenance = role === 'operator' || role === 'maintenance';

  const askAI = (q) => {
    setAiQuery(q);
    const lib = {
      'mejor rent': { text: 'Feedlot Campo Amigo Córdoba lidera con 19,1% proyectado. Capacidad disponible para una próxima emisión.', focus: 'FL-COR' },
      'alertas': { text: 'Hay 2 alertas activas: OT-235 vencida en Feedlot BA Oeste, y suba 11% maíz que afecta Santa Fe. Priorizar resolución antes del próximo ciclo.', focus: 'FL-BUE' },
      'comparar': { text: 'Córdoba Norte vs Santa Fe Centro: Córdoba lidera en sanidad (98 vs 94) y rentabilidad (19,1% vs 18,6%), Santa Fe lidera en costos operativos (−4%).', focus: null },
      'liquid': { text: 'BYC-005 (Hereford) liquida el 4 de junio. Distribución estimada: USD 309k netos a 33 inversores.', focus: 'FL-SFE' },
      'export': { text: 'Hay 2 rutas activas: Frigorífico Córdoba → Puerto Rosario → China (142 ton), y Frigorífico Santa Fe → Puerto BsAs → UE (86 ton).', focus: 'PT-ROS' },
      'dónde están': { text: 'Tus 3 lotes están en Córdoba Norte (BYC-001), BA Oeste (BYC-003) y Santa Fe Centro (BYC-005, próx. liquidación).', focus: 'FL-COR' },
    };
    const k = Object.keys(lib).find(x => q.toLowerCase().includes(x));
    setAiResp(lib[k] || { text: 'Procesé tu consulta. Sin coincidencias exactas. Probá: "¿Qué feedlot tiene mejor rentabilidad?", "¿Dónde están las alertas?", "Mostrame rutas de exportación".', focus: null });
    if (lib[k] && lib[k].focus) {
      const f = [...MAP_DATA.feedlots, ...MAP_DATA.ports].find(z => z.id === lib[k].focus);
      if (f) setSelected({ kind: 'feedlot', data: f });
    }
  };

  const aiSuggestions = {
    admin: ['¿Qué feedlot tiene mejor rentabilidad?', '¿Dónde están las alertas?', 'Comparar Córdoba vs Santa Fe', 'Mostrame rutas de exportación'],
    investor: ['¿Dónde están mis activos?', 'Mostrame mi ruta de exportación', 'Confianza de mis lotes', 'Oportunidades cercanas'],
    operator: ['¿Dónde están mis tareas de hoy?', 'Corrales con peor conversión', 'Animales en observación'],
    maintenance: ['Activos críticos en el mapa', 'OTs por impacto productivo', 'Sensores fuera de línea'],
  }[role] || [];

  return (
    <div>
      <SectionHeader
        eyebrow={titles.eyebrow}
        title={titles.title}
        sub={titles.sub}
        actions={
          <>
            <button className="btn btn-secondary"><Icon.download size={14}/> Reporte geográfico</button>
            <button className="btn btn-dark"><Icon.ai size={14}/> Preguntar al mapa</button>
          </>
        }
      />

      {/* KPI strip */}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${kpis.length}, 1fr)`, gap: 12, marginBottom: 16 }}>
        {kpis.map((k, i) => {
          const II = Icon[k.icon] || Icon.dashboard;
          return (
            <div key={i} className="card card-pad" style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div className="kpi-label">{k.l}</div>
                <div style={{ width: 26, height: 26, borderRadius: 7, background: 'var(--bg-sand)', color: 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><II size={13}/></div>
              </div>
              <div className="kpi-value" style={{ fontSize: 22 }}>{k.v}</div>
              <div className="kpi-sub">
                {k.delta != null && <span className={k.delta >= 0 ? 'delta-up' : 'delta-down'} style={{ marginRight: 6 }}>{k.delta >= 0 ? '▲' : '▼'} {Math.abs(k.delta).toFixed(1)}%</span>}
                {k.sub}
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter chips */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ fontSize: 11, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 600, marginRight: 4 }}>Vista:</div>
        {[
          { id: 'all', l: 'Operación completa' },
          { id: 'traceability', l: 'Trazabilidad' },
          { id: 'finance', l: 'Financiera' },
          { id: 'risk', l: 'Riesgos' },
          { id: 'export', l: 'Logística / Export' },
        ].map(f => (
          <button key={f.id} className={`btn btn-sm ${filter === f.id ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter(f.id)}>{f.l}</button>
        ))}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
          <input className="input" placeholder="Buscar lote, feedlot, provincia…" style={{ height: 32, fontSize: 12, width: 220 }} />
        </div>
      </div>

      {/* Map + Side panel grid */}
      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 380px' : '1fr', gap: 14 }}>
        <div className="card" style={{ padding: 0, overflow: 'hidden', position: 'relative', minHeight: 560 }}>
          {/* Layer toggles */}
          <div style={{ position: 'absolute', top: 14, left: 14, zIndex: 5, background: 'rgba(255,255,255,.92)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', borderRadius: 12, padding: '10px 12px', border: '1px solid var(--line)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--ink-4)', fontWeight: 600, marginBottom: 6 }}>Capas</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {layerDefs.map(l => (
                <label key={l.id} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer', userSelect: 'none' }}>
                  <input type="checkbox" checked={!!layers[l.id]} onChange={() => toggleLayer(l.id)} />
                  <span style={{ width: 9, height: 9, borderRadius: 3, background: l.color }} />
                  <span>{l.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div style={{ position: 'absolute', bottom: 14, left: 14, zIndex: 5, background: 'rgba(255,255,255,.92)', backdropFilter: 'blur(10px)', borderRadius: 10, padding: '8px 12px', border: '1px solid var(--line)', fontSize: 11, color: 'var(--ink-3)', display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 8, height: 8, borderRadius: 999, background: '#00C896' }}/> Operativo</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 8, height: 8, borderRadius: 999, background: '#F5A524' }}/> Atención</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 8, height: 8, borderRadius: 999, background: '#EF4444' }}/> Crítica</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 8, height: 8, borderRadius: 999, background: '#7C3AED' }}/> Export</span>
          </div>

          {/* Zoom controls */}
          <div style={{ position: 'absolute', top: 14, right: 14, zIndex: 5, display: 'flex', flexDirection: 'column', gap: 4, background: 'rgba(255,255,255,.92)', backdropFilter: 'blur(10px)', borderRadius: 10, padding: 6, border: '1px solid var(--line)' }}>
            <button className="btn-ghost" style={{ padding: 8, borderRadius: 6 }}><Icon.plus size={14}/></button>
            <div style={{ height: 1, background: 'var(--line)' }} />
            <button className="btn-ghost" style={{ padding: 8, borderRadius: 6 }}><span style={{ fontSize: 14, fontWeight: 700 }}>−</span></button>
            <div style={{ height: 1, background: 'var(--line)' }} />
            <button className="btn-ghost" style={{ padding: 8, borderRadius: 6 }}><Icon.pin size={14}/></button>
          </div>

          {/* Map SVG */}
          {isOperatorOrMaintenance ? (
            <FeedlotPlan onSelect={setSelected} role={role} layers={layers} />
          ) : (
            <ArgentinaMap layers={layers} onSelect={setSelected} highlightId={aiResp?.focus} role={role} />
          )}

          {/* AI search box bottom-right */}
          <div style={{ position: 'absolute', bottom: 14, right: 14, zIndex: 5, width: 360, maxWidth: 'calc(100% - 28px)' }}>
            <div style={{ background: 'rgba(7,26,45,.92)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', borderRadius: 14, padding: 14, border: '1px solid rgba(56,189,248,.20)', boxShadow: 'var(--shadow-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <div style={{ width: 26, height: 26, borderRadius: 7, background: 'rgba(56,189,248,.20)', color: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.ai size={14}/></div>
                <div style={{ fontSize: 12, color: '#fff', fontWeight: 600 }}>Preguntale al mapa</div>
                <span style={{ marginLeft: 'auto', fontSize: 10, color: '#7CDDB6' }}>● AgroAI</span>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <input className="input" placeholder="ej. ¿Dónde están las alertas?" value={aiQuery} onChange={e => setAiQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && askAI(aiQuery)} style={{ height: 34, fontSize: 12, background: 'rgba(255,255,255,.08)', color: '#fff', borderColor: 'rgba(255,255,255,.10)' }} />
                <button className="btn btn-primary btn-sm" onClick={() => askAI(aiQuery)}><Icon.send size={12}/></button>
              </div>
              {aiResp && (
                <div className="fade-in" style={{ marginTop: 10, padding: 10, background: 'rgba(56,189,248,.10)', borderRadius: 8, fontSize: 12, color: '#E0F2FE', lineHeight: 1.5, border: '1px solid rgba(56,189,248,.18)' }}>
                  {aiResp.text}
                </div>
              )}
              <div style={{ display: 'flex', gap: 4, marginTop: 8, flexWrap: 'wrap' }}>
                {aiSuggestions.slice(0, 3).map(s => (
                  <button key={s} onClick={() => askAI(s)} style={{ fontSize: 10.5, padding: '4px 9px', borderRadius: 999, background: 'rgba(255,255,255,.06)', color: '#CFE2F1', border: '1px solid rgba(255,255,255,.10)', cursor: 'pointer' }}>{s}</button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Side panel */}
        {selected && (
          <MapSidePanel selected={selected} role={role} onClose={() => setSelected(null)} goView={goView} />
        )}
      </div>
    </div>
  );
}

// ============== ARGENTINA MAP ==============
function ArgentinaMap({ layers, onSelect, highlightId, role }) {
  // simplified silhouette path for Argentina (stylized)
  const argPath = "M205 80 Q235 95 245 130 Q258 165 268 200 Q280 235 295 270 Q305 305 308 340 Q310 372 295 395 Q284 410 270 405 Q258 398 250 380 Q240 350 230 320 Q215 285 200 250 Q188 215 180 175 Q175 140 185 110 Q195 88 205 80 Z";
  return (
    <svg viewBox="100 60 320 360" style={{ display: 'block', width: '100%', height: 600, background: 'linear-gradient(180deg, #F1F5F9 0%, #E7EDF4 100%)' }}>
      <defs>
        <radialGradient id="glow-emerald" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#00C896" stopOpacity=".5" />
          <stop offset="100%" stopColor="#00C896" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glow-cyan" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity=".5" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glow-amber" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#F5A524" stopOpacity=".5" />
          <stop offset="100%" stopColor="#F5A524" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glow-red" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#EF4444" stopOpacity=".55" />
          <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
        </radialGradient>
        <pattern id="grid-map" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(7,26,45,.04)" strokeWidth="1"/>
        </pattern>
        <linearGradient id="route-grad" x1="0" x2="1">
          <stop offset="0%" stopColor="#00C896" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>

      {/* grid bg */}
      <rect x="100" y="60" width="320" height="360" fill="url(#grid-map)" />

      {/* Heatmap underlay */}
      {layers.heatmap && (
        <>
          <circle cx="280" cy="220" r="60" fill="url(#glow-emerald)" />
          <circle cx="310" cy="200" r="45" fill="url(#glow-emerald)" />
          <circle cx="340" cy="260" r="50" fill="url(#glow-amber)" />
        </>
      )}

      {/* Argentina silhouette */}
      <path d={argPath} fill="#fff" stroke="rgba(7,26,45,.25)" strokeWidth="1" />
      {/* Province dividers (sketch) */}
      <path d="M205 130 Q260 145 290 165 M210 180 Q270 195 305 215 M215 230 Q275 245 310 270 M220 280 Q280 300 305 320" fill="none" stroke="rgba(7,26,45,.08)" strokeWidth=".8" />

      {/* country labels */}
      <text x="375" y="120" fontSize="9" fill="#94A3B8" fontFamily="JetBrains Mono">BRASIL</text>
      <text x="160" y="170" fontSize="9" fill="#94A3B8" fontFamily="JetBrains Mono">CHILE</text>
      <text x="380" y="180" fontSize="9" fill="#94A3B8" fontFamily="JetBrains Mono">URUGUAY</text>
      <text x="155" y="350" fontSize="9" fill="#94A3B8" fontFamily="JetBrains Mono">PACÍFICO</text>
      <text x="365" y="340" fontSize="9" fill="#94A3B8" fontFamily="JetBrains Mono">ATLÁNTICO</text>

      {/* Routes (animated dashed) */}
      {layers.routes && MAP_DATA.routes.map(r => (
        <g key={r.id}>
          <path
            d={`M${r.from[0]} ${r.from[1]} ${r.via ? `Q${r.via[0]} ${r.via[1]-15} ${r.via[0]} ${r.via[1]} T` : 'L'}${r.to[0]} ${r.to[1]}`}
            stroke={r.color}
            strokeWidth="2.5"
            fill="none"
            strokeDasharray={r.dashed ? '5 4' : '0'}
            strokeLinecap="round"
            opacity=".85"
          >
            {r.dashed && <animate attributeName="stroke-dashoffset" from="0" to="-18" dur="1.5s" repeatCount="indefinite"/>}
          </path>
        </g>
      ))}

      {/* Origins */}
      {layers.origins && MAP_DATA.origins.map(o => (
        <g key={o.id} style={{ cursor: 'pointer' }} onClick={() => onSelect({ kind: 'origin', data: o })}>
          <circle cx={o.x} cy={o.y} r="14" fill="url(#glow-cyan)" />
          <circle cx={o.x} cy={o.y} r="5" fill="#7C3AED" stroke="#fff" strokeWidth="1.5" />
          <text x={o.x + 9} y={o.y + 3} fontSize="7" fill="#5B21B6" fontFamily="JetBrains Mono">{o.breed}</text>
        </g>
      ))}

      {/* Frigoríficos */}
      {layers.frigorificos && MAP_DATA.frigorificos.map(f => (
        <g key={f.id} style={{ cursor: 'pointer' }} onClick={() => onSelect({ kind: 'frigorifico', data: f })}>
          <rect x={f.x - 6} y={f.y - 6} width="12" height="12" fill="#F5A524" stroke="#fff" strokeWidth="1.5" rx="2" />
          <text x={f.x + 10} y={f.y + 3} fontSize="7.5" fill="#8a5a0a" fontWeight="600" fontFamily="Inter">{f.name.replace('Frigorífico ', 'Frig. ')}</text>
        </g>
      ))}

      {/* Ports */}
      {layers.ports && MAP_DATA.ports.map(p => (
        <g key={p.id} style={{ cursor: 'pointer' }} onClick={() => onSelect({ kind: 'port', data: p })}>
          <circle cx={p.x} cy={p.y} r="16" fill="url(#glow-amber)" />
          <path d={`M${p.x - 5} ${p.y - 5} L${p.x + 5} ${p.y - 5} L${p.x + 5} ${p.y + 5} L${p.x - 5} ${p.y + 5} Z`} fill="#7C3AED" stroke="#fff" strokeWidth="1.5" />
          <text x={p.x + 10} y={p.y + 3} fontSize="7.5" fill="#5B21B6" fontWeight="600" fontFamily="Inter">{p.name}</text>
        </g>
      ))}

      {/* Feedlots (most prominent) */}
      {layers.feedlots && MAP_DATA.feedlots.map(f => {
        const isHigh = highlightId === f.id;
        const color = f.alerts > 0 ? '#F5A524' : '#00A878';
        return (
          <g key={f.id} style={{ cursor: 'pointer' }} onClick={() => onSelect({ kind: 'feedlot', data: f })}>
            <circle cx={f.x} cy={f.y} r="22" fill="url(#glow-emerald)" opacity={isHigh ? '1' : '.7'} />
            {isHigh && <circle cx={f.x} cy={f.y} r="18" fill="none" stroke="#00C896" strokeWidth="1.5">
              <animate attributeName="r" values="14;22;14" dur="2s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="1;.2;1" dur="2s" repeatCount="indefinite"/>
            </circle>}
            <circle cx={f.x} cy={f.y} r="9" fill={color} stroke="#fff" strokeWidth="2" />
            <text x={f.x} y={f.y + 3} fontSize="9" fill="#fff" textAnchor="middle" fontWeight="700" fontFamily="Inter">{f.lotes}</text>
            <text x={f.x + 13} y={f.y - 6} fontSize="8" fill="var(--ink)" fontWeight="700" fontFamily="Inter">{f.name.replace('Feedlot ','')}</text>
            <text x={f.x + 13} y={f.y + 5} fontSize="6.5" fill="var(--ink-3)" fontFamily="JetBrains Mono">{f.occupancy}/{f.capacity}</text>
            {f.alerts > 0 && (
              <circle cx={f.x + 7} cy={f.y - 7} r="3.5" fill="#EF4444" stroke="#fff" strokeWidth="1" />
            )}
          </g>
        );
      })}

      {/* Opportunities */}
      {layers.opportunities && MAP_DATA.opportunities.map(o => (
        <g key={o.id} style={{ cursor: 'pointer' }} onClick={() => onSelect({ kind: 'opportunity', data: o })}>
          <circle cx={o.x + 16} cy={o.y - 12} r="11" fill="url(#glow-amber)" />
          <path d={`M${o.x + 16} ${o.y - 18} L${o.x + 22} ${o.y - 12} L${o.x + 16} ${o.y - 6} L${o.x + 10} ${o.y - 12} Z`} fill="#F5A524" stroke="#fff" strokeWidth="1.3" />
          <text x={o.x + 16} y={o.y - 10} fontSize="6" fill="#3d2c08" fontWeight="700" textAnchor="middle">$</text>
        </g>
      ))}

      {/* Alerts */}
      {layers.alerts && MAP_DATA.alerts.map(a => (
        <g key={a.id} style={{ cursor: 'pointer' }} onClick={() => onSelect({ kind: 'alert', data: a })}>
          <circle cx={a.x - 14} cy={a.y - 4} r="10" fill="url(#glow-red)" />
          <circle cx={a.x - 14} cy={a.y - 4} r="6" fill="#EF4444" stroke="#fff" strokeWidth="1.5">
            <animate attributeName="r" values="5;7;5" dur="1.4s" repeatCount="indefinite"/>
          </circle>
          <text x={a.x - 14} y={a.y - 1} fontSize="8" fill="#fff" textAnchor="middle" fontWeight="700">!</text>
        </g>
      ))}

      {/* Trust badges for investor */}
      {role === 'investor' && layers.confidence && MAP_DATA.feedlots.map(f => (
        <g key={`tr-${f.id}`} pointerEvents="none">
          <rect x={f.x - 18} y={f.y + 18} width="36" height="14" rx="3" fill="#fff" stroke="#00A878" strokeWidth="1" />
          <text x={f.x} y={f.y + 27} fontSize="8" fill="#00604A" fontWeight="700" textAnchor="middle" fontFamily="Inter">{f.trust}/100</text>
        </g>
      ))}
    </svg>
  );
}

// ============== FEEDLOT PLAN VIEW (operator + maintenance) ==============
function FeedlotPlan({ onSelect, role, layers }) {
  // Schematic feedlot layout with corrals, buildings, sensors
  const corrales = [
    { id: 'C-04', x: 80, y: 80, w: 70, h: 50, head: 64, status: 'ok' },
    { id: 'C-05', x: 160, y: 80, w: 70, h: 50, head: 58, status: 'ok' },
    { id: 'C-07', x: 240, y: 80, w: 70, h: 50, head: 71, status: 'ok' },
    { id: 'C-08', x: 80, y: 140, w: 70, h: 50, head: 68, status: 'alert' },
    { id: 'C-12', x: 160, y: 140, w: 70, h: 50, head: 62, status: 'alert' },
    { id: 'C-14', x: 240, y: 140, w: 70, h: 50, head: 55, status: 'ok' },
    { id: 'C-16', x: 80, y: 200, w: 70, h: 50, head: 49, status: 'ok' },
    { id: 'C-18', x: 160, y: 200, w: 70, h: 50, head: 63, status: 'ok' },
    { id: 'C-20', x: 240, y: 200, w: 70, h: 50, head: 71, status: 'ok' },
  ];
  const sensors = [
    { id: 'S1', x: 115, y: 80, ok: true }, { id: 'S2', x: 195, y: 80, ok: true },
    { id: 'S3', x: 275, y: 80, ok: true }, { id: 'S4', x: 115, y: 140, ok: false },
    { id: 'S5', x: 195, y: 140, ok: true }, { id: 'S6', x: 275, y: 140, ok: true },
  ];
  return (
    <svg viewBox="0 0 420 360" style={{ display: 'block', width: '100%', height: 600, background: 'linear-gradient(180deg, #F1F5F9 0%, #E7EDF4 100%)' }}>
      <defs>
        <pattern id="grid-feedlot" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(7,26,45,.05)" strokeWidth="1"/>
        </pattern>
      </defs>
      <rect width="420" height="360" fill="url(#grid-feedlot)" />

      {/* Compass */}
      <g transform="translate(370, 30)">
        <circle r="14" fill="#fff" stroke="var(--line)"/>
        <path d="M0 -8 L3 0 L0 8 L-3 0 Z" fill="#0B1F33"/>
        <text y="-10" fontSize="6" fill="#475569" textAnchor="middle" fontFamily="JetBrains Mono">N</text>
      </g>

      {/* Buildings */}
      <g>
        <rect x="20" y="80" width="50" height="50" fill="#102A43" rx="3"/>
        <text x="45" y="108" fontSize="7" fill="#fff" textAnchor="middle" fontWeight="600">Balanza</text>
      </g>
      <g>
        <rect x="20" y="140" width="50" height="50" fill="#1E2B3D" rx="3"/>
        <text x="45" y="168" fontSize="7" fill="#fff" textAnchor="middle" fontWeight="600">Veterin.</text>
      </g>
      <g>
        <rect x="20" y="200" width="50" height="50" fill="#475569" rx="3"/>
        <text x="45" y="228" fontSize="7" fill="#fff" textAnchor="middle" fontWeight="600">Depósito</text>
      </g>
      <g>
        <rect x="320" y="80" width="80" height="170" fill="#E7EDF4" stroke="#94A3B8" strokeDasharray="4 3" rx="6"/>
        <text x="360" y="170" fontSize="9" fill="#475569" textAnchor="middle" fontWeight="600">Carga / Descarga</text>
      </g>

      {/* Corrales */}
      {corrales.map(c => {
        const color = c.status === 'alert' ? '#F5A524' : '#00A878';
        return (
          <g key={c.id} style={{ cursor: 'pointer' }} onClick={() => onSelect({ kind: 'corral', data: c })}>
            <rect x={c.x} y={c.y} width={c.w} height={c.h} fill={c.status === 'alert' ? 'rgba(245,165,36,.12)' : 'rgba(0,200,150,.10)'} stroke={color} strokeWidth="1.5" rx="4" />
            <text x={c.x + 6} y={c.y + 16} fontSize="11" fill="var(--ink)" fontWeight="700" fontFamily="Plus Jakarta Sans">{c.id}</text>
            <text x={c.x + c.w/2} y={c.y + 35} fontSize="14" fill={color} textAnchor="middle" fontWeight="700" fontFamily="Plus Jakarta Sans">{c.head}</text>
            <text x={c.x + c.w/2} y={c.y + 44} fontSize="7" fill="var(--ink-4)" textAnchor="middle" fontFamily="JetBrains Mono">cab</text>
            {c.status === 'alert' && (
              <circle cx={c.x + c.w - 7} cy={c.y + 7} r="3" fill="#EF4444">
                <animate attributeName="opacity" values="1;.3;1" dur="1.2s" repeatCount="indefinite"/>
              </circle>
            )}
          </g>
        );
      })}

      {/* Sensors */}
      {layers.sensors && sensors.map(s => (
        <g key={s.id}>
          <circle cx={s.x} cy={s.y - 3} r="2.5" fill={s.ok ? '#38BDF8' : '#EF4444'} />
          {s.ok && <circle cx={s.x} cy={s.y - 3} r="4.5" fill="none" stroke="#38BDF8" strokeWidth=".8" opacity=".5">
            <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite"/>
          </circle>}
        </g>
      ))}

      {/* Task path for operator */}
      {role === 'operator' && layers.tasks && (
        <g>
          <path d="M45 105 L115 105 L195 105 L275 105 L275 165 L115 165 L115 225 L275 225" fill="none" stroke="#F5A524" strokeWidth="2" strokeDasharray="4 3" strokeLinecap="round" opacity=".75">
            <animate attributeName="stroke-dashoffset" from="0" to="-14" dur="1.5s" repeatCount="indefinite"/>
          </path>
          <text x="200" y="20" fontSize="9" fill="#8a5a0a" fontWeight="600" fontFamily="Inter">Recorrido sugerido del turno · 7 paradas</text>
        </g>
      )}
    </svg>
  );
}

// ============== SIDE PANEL ==============
function MapSidePanel({ selected, role, onClose, goView }) {
  const { kind, data } = selected;
  return (
    <div className="card fade-in" style={{ padding: 0, overflow: 'hidden', maxHeight: 720, overflowY: 'auto' }}>
      {kind === 'feedlot' && <FeedlotPanel f={data} role={role} onClose={onClose} goView={goView} />}
      {kind === 'origin' && <SimplePanel title={data.name} sub={data.city} onClose={onClose} rows={[['Cabezas de origen', data.head], ['Raza', data.breed], ['Trazabilidad', 'Validada']]} badge="Origen" badgeColor="badge-violet" />}
      {kind === 'frigorifico' && <SimplePanel title={data.name} sub={data.city} onClose={onClose} rows={[['Tipo', data.type], ['Habilitado', data.habilitado], ['Auditoría última', 'Mayo 2026']]} badge="Frigorífico" badgeColor="badge-gold" />}
      {kind === 'port' && <SimplePanel title={data.name} sub={data.city} onClose={onClose} rows={[['Volumen embarcado', `${data.vol} ton`], ['Destinos', data.destinos], ['Operación activa', 'Sí']]} badge="Puerto · Export" badgeColor="badge-violet" />}
      {kind === 'opportunity' && <OpportunityPanel o={data} role={role} onClose={onClose} goView={goView} />}
      {kind === 'alert' && <SimplePanel title={data.text} sub={`Tipo: ${data.type}`} onClose={onClose} rows={[['Estado', 'Activa'], ['Detectada', 'Hace 1h']]} badge="Alerta crítica" badgeColor="badge-red" />}
      {kind === 'corral' && <CorralPanel c={data} role={role} onClose={onClose} />}
    </div>
  );
}

function FeedlotPanel({ f, role, onClose, goView }) {
  return (
    <>
      <div style={{ padding: 20, background: 'var(--grad-hero)', color: '#fff', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: 14, right: 14, padding: 6, background: 'rgba(255,255,255,.10)', border: 'none', borderRadius: 8, color: '#fff', cursor: 'pointer' }}><Icon.x size={14}/></button>
        <span className="badge badge-cyan" style={{ background: 'rgba(56,189,248,.20)', color: '#7DD3FC', border: '1px solid rgba(56,189,248,.28)' }}>Feedlot</span>
        <div className="display" style={{ fontSize: 18, fontWeight: 700, marginTop: 10, letterSpacing: '-0.01em' }}>{f.name}</div>
        <div style={{ fontSize: 12, color: '#7CDDB6', marginTop: 4 }}><Icon.pin size={11}/> {f.city}</div>
      </div>
      <div style={{ padding: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          <Mini label="Capacidad" value={f.capacity.toLocaleString()} />
          <Mini label="Ocupación" value={`${Math.round(f.occupancy/f.capacity*100)}%`} />
          <Mini label="Lotes activos" value={f.lotes} />
          <Mini label="Operador" value={f.operador} />
          <Mini label="Sanidad" value={`${f.sanidad}/100`} />
          <Mini label="Infraestructura" value={`${f.infra}/100`} />
        </div>

        {/* Trust score */}
        <div style={{ padding: 14, borderRadius: 12, background: 'var(--green-50)', border: '1px solid #B7E8D6', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ position: 'relative', width: 56, height: 56 }}>
              <svg width="56" height="56">
                <circle cx="28" cy="28" r="22" stroke="#E2E8F0" strokeWidth="6" fill="none"/>
                <circle cx="28" cy="28" r="22" stroke="#00A878" strokeWidth="6" fill="none"
                  strokeDasharray={2*Math.PI*22} strokeDashoffset={2*Math.PI*22 * (1 - f.trust/100)}
                  strokeLinecap="round" transform="rotate(-90 28 28)" />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, color: '#00604A' }}>{f.trust}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: '#00604A', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em' }}>Índice de Confianza</div>
              <div style={{ fontSize: 13.5, fontWeight: 600, marginTop: 2 }}>Muy alta</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>Documentos, evidencias, sanidad y auditoría completos.</div>
            </div>
          </div>
        </div>

        {/* Hash */}
        <div style={{ padding: 12, background: 'var(--bg-sand)', borderRadius: 10, marginBottom: 14 }}>
          <div style={{ fontSize: 10.5, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 600 }}>Trazabilidad on-chain</div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-2)', marginTop: 4 }}>0x{f.id.toLowerCase()}…f1c · EVM testnet</div>
          <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)', marginTop: 2 }}>Última actualización · hace 4 min</div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {role === 'admin' && (
            <>
              <button className="btn btn-primary btn-sm" onClick={() => goView('admin-lotes')}>Ver lotes del feedlot <Icon.arrowRight size={11}/></button>
              <button className="btn btn-secondary btn-sm" onClick={() => goView('admin-passport')}>Pasaporte digital</button>
              <button className="btn btn-secondary btn-sm">Comparar con otros feedlots</button>
              <button className="btn btn-dark btn-sm" onClick={() => goView('admin-ai')}><Icon.ai size={12}/> Consultar AgroAI</button>
            </>
          )}
          {role === 'investor' && (
            <>
              <button className="btn btn-primary btn-sm" onClick={() => goView('inv-traceability')}>Ver pasaporte digital <Icon.arrowRight size={11}/></button>
              <button className="btn btn-secondary btn-sm" onClick={() => goView('inv-reports')}>Ver último reporte</button>
              <button className="btn btn-dark btn-sm" onClick={() => goView('inv-ai')}><Icon.ai size={12}/> Preguntar a AgroAI Coach</button>
            </>
          )}
        </div>
      </div>
    </>
  );
}

function OpportunityPanel({ o, role, onClose, goView }) {
  return (
    <>
      <div style={{ padding: 20, background: 'linear-gradient(135deg, #F5A524, #FFB020)', color: '#3d2c08', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: 14, right: 14, padding: 6, background: 'rgba(0,0,0,.12)', border: 'none', borderRadius: 8, color: '#3d2c08', cursor: 'pointer' }}><Icon.x size={14}/></button>
        <span style={{ display: 'inline-block', padding: '3px 9px', background: 'rgba(0,0,0,.15)', borderRadius: 999, fontSize: 11, fontWeight: 600 }}>Oportunidad abierta</span>
        <div className="display" style={{ fontSize: 18, fontWeight: 700, marginTop: 10 }}>{o.name}</div>
        <div style={{ fontSize: 12, marginTop: 4 }}>{o.feedlot}</div>
      </div>
      <div style={{ padding: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          <Mini label="Rent. objetivo" value={`${o.yield}%`} />
          <Mini label="Riesgo" value={o.risk} />
          <Mini label="Destino" value={o.destino} />
          <Mini label="Plazo" value="~6 meses" />
        </div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
            <span style={{ color: 'var(--ink-3)' }}>Progreso de fondeo</span>
            <span className="mono" style={{ fontWeight: 700 }}>{o.funding}%</span>
          </div>
          <div className="progress-track"><div className="progress-fill gold" style={{ width: `${o.funding}%` }}/></div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <button className="btn btn-primary btn-sm" onClick={() => goView('inv-opportunities')}>Invertir en este lote <Icon.arrowRight size={11}/></button>
          <button className="btn btn-secondary btn-sm" onClick={() => goView('inv-simulator')}>Simular inversión</button>
          <button className="btn btn-secondary btn-sm">Ver detalle</button>
        </div>
      </div>
    </>
  );
}

function CorralPanel({ c, role, onClose }) {
  return (
    <>
      <div style={{ padding: 20, background: 'var(--grad-hero)', color: '#fff', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: 14, right: 14, padding: 6, background: 'rgba(255,255,255,.10)', border: 'none', borderRadius: 8, color: '#fff', cursor: 'pointer' }}><Icon.x size={14}/></button>
        <span className="badge badge-cyan" style={{ background: 'rgba(56,189,248,.20)', color: '#7DD3FC', border: '1px solid rgba(56,189,248,.28)' }}>Corral · {c.id}</span>
        <div className="display" style={{ fontSize: 22, fontWeight: 700, marginTop: 10 }}>{c.head} cabezas</div>
        <div style={{ fontSize: 12, color: '#7CDDB6', marginTop: 4 }}>Lote BYC-001 · Angus</div>
      </div>
      <div style={{ padding: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          <Mini label="Peso promedio" value="348 kg" />
          <Mini label="ADG" value="1,52 kg/d" />
          <Mini label="FCR" value="6,4" />
          <Mini label="Sanidad" value={c.status === 'alert' ? 'Atención' : 'Óptimo'} />
        </div>
        {c.status === 'alert' && (
          <div style={{ padding: 12, borderRadius: 10, background: 'rgba(245,165,36,.10)', border: '1px solid #FFD680', marginBottom: 12 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <Icon.alert size={14}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#8a5a0a' }}>3 animales con observación</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>Caída de consumo y temperatura corporal elevada. Veterinario notificado.</div>
              </div>
            </div>
          </div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <button className="btn btn-primary btn-sm">Registrar pesada</button>
          <button className="btn btn-secondary btn-sm">Registrar alimentación</button>
          {role === 'operator' && <button className="btn btn-secondary btn-sm">Reportar incidencia</button>}
          {role === 'maintenance' && <button className="btn btn-secondary btn-sm">Crear orden de trabajo</button>}
        </div>
      </div>
    </>
  );
}

function SimplePanel({ title, sub, rows, onClose, badge, badgeColor }) {
  return (
    <>
      <div style={{ padding: 20, borderBottom: '1px solid var(--line)', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: 14, right: 14, padding: 6, background: 'var(--bg-muted)', border: 'none', borderRadius: 8, cursor: 'pointer' }}><Icon.x size={14}/></button>
        {badge && <span className={`badge ${badgeColor}`}>{badge}</span>}
        <div className="display" style={{ fontSize: 17, fontWeight: 700, marginTop: 8 }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>{sub}</div>
      </div>
      <div style={{ padding: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {rows.map(([k, v], i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < rows.length - 1 ? '1px solid var(--line-soft)' : 'none', fontSize: 13 }}>
              <span style={{ color: 'var(--ink-3)' }}>{k}</span>
              <span style={{ fontWeight: 600 }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

Object.assign(window, { OperationsMap });
