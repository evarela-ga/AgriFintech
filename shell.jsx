// App shell: Sidebar, Topbar, AI panel, KPI cards, modals.

const { useState: _useState, useEffect: _useEffect, useMemo: _useMemo, useRef: _useRef } = React;

function Logo({ light = false }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{
        width: 32, height: 32, borderRadius: 9,
        background: light
          ? 'linear-gradient(135deg, #00C896 0%, #38BDF8 100%)'
          : 'linear-gradient(135deg, #00A878 0%, #38BDF8 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative',
        boxShadow: light ? '0 4px 14px rgba(0,200,150,.35)' : '0 4px 14px rgba(0,168,120,.25)',
      }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M5 9c0-3 3-5 7-5s7 2 7 5v3a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" stroke="#fff" strokeWidth="1.7" fill="none" />
          <path d="M3 6l2 3M21 6l-2 3" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="9.5" cy="11" r="1.2" fill="#fff" />
          <circle cx="14.5" cy="11" r="1.2" fill="#fff" />
        </svg>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
        <div className="display" style={{ fontSize: 15.5, color: light ? '#fff' : 'var(--ink)', letterSpacing: '-0.015em', fontWeight: 700 }}>BeefYield</div>
        <div style={{ fontSize: 9.5, color: light ? '#7CDDB6' : 'var(--ink-3)', letterSpacing: '.22em', textTransform: 'uppercase', fontWeight: 600 }}>Capital</div>
      </div>
    </div>
  );
}

function RoleBadge({ role }) {
  const labels = { admin: 'Administrador General', operator: 'Operador', maintenance: 'Mantenimiento', investor: 'Inversor' };
  const colors = { admin: 'badge-gold', operator: 'badge-blue', maintenance: 'badge-gray', investor: 'badge-green' };
  return <span className={`badge ${colors[role]}`}><span className="dot" /> {labels[role]}</span>;
}

function Sidebar({ role, view, setView, open, onClose, onLogout }) {
  const navs = {
    admin: [
      { section: 'Comando' },
      { id: 'admin-dashboard', icon: 'dashboard', label: 'Dashboard Ejecutivo' },
      { id: 'admin-decisions', icon: 'sparkle', label: 'Centro de Decisiones' },
      { id: 'admin-ai', icon: 'ai', label: 'AgroAI Command' },
      { section: 'Activos' },
      { id: 'admin-lotes', icon: 'lote', label: 'Lotes Ganaderos' },
      { id: 'admin-animals', icon: 'cow', label: 'Animales' },
      { id: 'admin-feedlots', icon: 'feedlot', label: 'Feedlots' },
      { id: 'admin-tokenization', icon: 'token', label: 'Tokenización' },
      { id: 'admin-passport', icon: 'shield', label: 'Pasaporte Digital' },
      { section: 'Mercado' },
      { id: 'admin-map', icon: 'pin', label: 'Mapa Estratégico' },
      { id: 'admin-opportunities', icon: 'trend', label: 'Oportunidades' },
      { id: 'admin-investors', icon: 'users', label: 'Inversores' },
      { id: 'admin-traceability', icon: 'hash', label: 'Trazabilidad' },
      { id: 'admin-exports', icon: 'globe', label: 'Exportaciones' },
      { section: 'Finanzas' },
      { id: 'admin-finance', icon: 'dollar', label: 'Finanzas' },
      { id: 'admin-liquidations', icon: 'doc', label: 'Liquidaciones' },
      { id: 'admin-reports', icon: 'doc', label: 'Reportes' },
      { section: 'Sistema' },
      { id: 'admin-alerts', icon: 'bell', label: 'Alertas' },
      { id: 'admin-audit', icon: 'shield', label: 'Auditoría' },
      { id: 'admin-config', icon: 'cog', label: 'Configuración' },
      { section: 'Aprendizaje' },
      { id: 'learn', icon: 'sparkle', label: 'Centro de Aprendizaje' },
    ],
    operator: [
      { section: 'Operación' },
      { id: 'op-dashboard', icon: 'dashboard', label: 'Mi panel' },
      { id: 'op-tasks', icon: 'check', label: 'Mis tareas' },
      { id: 'op-animals', icon: 'cow', label: 'Animales' },
      { id: 'op-corrales', icon: 'feedlot', label: 'Corrales' },
      { id: 'op-map', icon: 'pin', label: 'Mapa del feedlot' },
      { id: 'op-pesadas', icon: 'scale', label: 'Pesadas' },
      { id: 'op-feed', icon: 'flame', label: 'Alimentación' },
      { id: 'op-health', icon: 'pill', label: 'Sanidad' },
      { id: 'op-incidents', icon: 'alert', label: 'Incidencias' },
      { id: 'op-docs', icon: 'doc', label: 'Documentación' },
      { id: 'op-ai', icon: 'ai', label: 'Agente operativo' },
      { section: 'Aprendizaje' },
      { id: 'learn', icon: 'sparkle', label: 'Centro de Aprendizaje' },
    ],
    maintenance: [
      { section: 'Mantenimiento' },
      { id: 'mt-dashboard', icon: 'dashboard', label: 'Dashboard' },
      { id: 'mt-orders', icon: 'wrench', label: 'Órdenes de trabajo' },
      { id: 'mt-infra', icon: 'feedlot', label: 'Infraestructura' },
      { id: 'mt-map', icon: 'pin', label: 'Mapa de infraestructura' },
      { id: 'mt-sensors', icon: 'spark', label: 'Sensores' },
      { id: 'mt-preventive', icon: 'cog', label: 'Preventivo' },
      { id: 'mt-stock', icon: 'truck', label: 'Repuestos' },
      { id: 'mt-reports', icon: 'doc', label: 'Reportes' },
      { id: 'mt-ai', icon: 'ai', label: 'Agente mantenimiento' },
      { section: 'Aprendizaje' },
      { id: 'learn', icon: 'sparkle', label: 'Centro de Aprendizaje' },
    ],
    investor: [
      { section: 'Mi cuenta' },
      { id: 'inv-dashboard', icon: 'dashboard', label: 'Mi panel' },
      { id: 'inv-opportunities', icon: 'trend', label: 'Oportunidades' },
      { id: 'inv-portfolio', icon: 'lote', label: 'Mis inversiones' },
      { id: 'inv-map', icon: 'pin', label: 'Mapa de mis activos' },
      { id: 'inv-simulator', icon: 'spark', label: 'Simulador' },
      { id: 'inv-traceability', icon: 'hash', label: 'Trazabilidad' },
      { id: 'inv-liquidations', icon: 'dollar', label: 'Liquidaciones' },
      { section: 'BeefYield Club' },
      { id: 'inv-club', icon: 'sparkle', label: 'Investor Hub' },
      { section: 'Herramientas' },
      { id: 'inv-reports', icon: 'doc', label: 'Reportes' },
      { id: 'inv-docs', icon: 'shield', label: 'Documentos' },
      { id: 'inv-ai', icon: 'ai', label: 'Mi Asesor AgroAI' },
      { id: 'inv-profile', icon: 'user', label: 'Perfil' },
      { section: 'Aprendizaje' },
      { id: 'learn', icon: 'sparkle', label: 'Centro de Aprendizaje' },
    ],
    vet: [
      { section: 'Sanitario' },
      { id: 'vet-dashboard', icon: 'dashboard', label: 'Dashboard sanitario' },
      { id: 'vet-animals', icon: 'cow', label: 'Animales en seguimiento' },
      { id: 'vet-controls', icon: 'check', label: 'Controles' },
      { id: 'vet-treatments', icon: 'pill', label: 'Tratamientos' },
      { id: 'vet-vaccination', icon: 'spark', label: 'Vacunación' },
      { id: 'vet-meds', icon: 'pill', label: 'Medicamentos · stock' },
      { id: 'vet-isolation', icon: 'shield', label: 'Aislamiento' },
      { id: 'vet-mortality', icon: 'alert', label: 'Mortalidad' },
      { section: 'Bienestar y bioseguridad' },
      { id: 'vet-welfare', icon: 'check', label: 'Bienestar animal' },
      { id: 'vet-biosec', icon: 'shield', label: 'Bioseguridad' },
      { id: 'vet-map', icon: 'pin', label: 'Mapa sanitario' },
      { section: 'Sistema' },
      { id: 'vet-alerts', icon: 'bell', label: 'Alertas' },
      { id: 'vet-ai', icon: 'ai', label: 'AgroAI Vet' },
      { id: 'vet-reports', icon: 'doc', label: 'Reportes' },
      { id: 'vet-docs', icon: 'doc', label: 'Documentación' },
      { section: 'Aprendizaje' },
      { id: 'learn', icon: 'sparkle', label: 'Centro de Aprendizaje' },
    ],
  };
  const items = navs[role] || [];
  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div style={{ padding: '6px 8px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Logo light />
        <button className="btn-ghost" onClick={onClose} style={{ display: 'none' }}><Icon.x size={16} /></button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {items.map((it, i) => {
          if (it.section) return <div key={i} className="nav-section">{it.section}</div>;
          const II = Icon[it.icon];
          return (
            <div key={it.id} className={`nav-item ${view === it.id ? 'active' : ''}`} onClick={() => { setView(it.id); onClose && onClose(); }}>
              <II size={16} />
              <span>{it.label}</span>
            </div>
          );
        })}
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,.08)', padding: '14px 8px 4px', marginTop: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 6px 12px' }}>
          <div style={{ width: 30, height: 30, borderRadius: 999, background: '#102A43', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#38BDF8', fontWeight: 600, fontSize: 12 }}>
            {{admin: 'AG', operator: 'OP', maintenance: 'MT', investor: 'TI', vet: 'DA'}[role]}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12.5, color: '#fff', fontWeight: 500 }}>
              {{admin: 'Andrés Galarza', operator: 'M. Quiroga', maintenance: 'J. Romero', investor: 'Tomás Iglesias', vet: 'Dr. Aguirre'}[role]}
            </div>
            <div style={{ fontSize: 10.5, color: '#7d8c95' }}>
              {{admin: 'Admin General', operator: 'Operador campo', maintenance: 'Mantenimiento', investor: 'Inversor pequeño', vet: 'Veterinario'}[role]}
            </div>
          </div>
        </div>
        <div className="nav-item" onClick={onLogout}>
          <Icon.logout size={15} />
          <span>Cerrar sesión</span>
        </div>
        <div style={{ fontSize: 9.5, color: '#5a6c75', textAlign: 'center', marginTop: 14, padding: '8px 4px', lineHeight: 1.6 }}>
          Powered by <span style={{ color: '#38BDF8' }}>GoodApps</span> · v1.0 prototype
        </div>
      </div>
    </aside>
  );
}

function Topbar({ title, sub, onAI, onMenu, role, onSwitchRole, showAI = true }) {
  const [search, setSearch] = _useState('');
  return (
    <header className="topbar">
      <button className="btn-ghost" onClick={onMenu} style={{ marginRight: 10, padding: 8, display: 'none' }}><Icon.menu size={18} /></button>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="display" style={{ fontSize: 16, fontWeight: 600, color: 'var(--ink)' }}>{title}</div>
        {sub && <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{sub}</div>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div className="hide-mobile" style={{ position: 'relative', width: 260 }}>
          <input
            className="input"
            placeholder="Buscar lotes, animales, inversores…"
            value={search} onChange={e => setSearch(e.target.value)}
            style={{ paddingLeft: 36, height: 36 }}
          />
          <div style={{ position: 'absolute', left: 12, top: 10.5, color: 'var(--ink-4)', pointerEvents: 'none' }}><Icon.search size={15} /></div>
        </div>
        <button className="btn btn-secondary btn-sm hide-mobile" onClick={onSwitchRole}>
          <Icon.user size={14} /> Cambiar rol
        </button>
        <button className="btn-ghost" style={{ position: 'relative', padding: 8, borderRadius: 8 }}>
          <Icon.bell size={18} />
          <span style={{ position: 'absolute', top: 6, right: 6, width: 6, height: 6, background: '#EF4444', borderRadius: 999 }} />
        </button>
        {showAI && (
          <button className="btn btn-dark btn-sm" onClick={onAI}>
            <Icon.ai size={14} /> {role === 'investor' ? 'Mi Asesor AI' : role === 'vet' ? 'AgroAI Vet' : 'AgroAI'}
          </button>
        )}
      </div>
    </header>
  );
}

// KPI card
function KPI({ label, value, sub, delta, icon, accent, spark, valueColor }) {
  return (
    <div className="card card-pad" style={{ minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div className="kpi-label">{label}</div>
        {icon && (
          <div style={{ width: 28, height: 28, borderRadius: 8, background: accent || 'var(--bg-sand)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-2)' }}>
            {icon}
          </div>
        )}
      </div>
      <div className="kpi-value" style={{ color: valueColor || 'var(--ink)' }}>{value}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, gap: 8 }}>
        <div className="kpi-sub">
          {delta != null && (
            <span className={delta >= 0 ? 'delta-up' : 'delta-down'} style={{ marginRight: 6 }}>
              {delta >= 0 ? '▲' : '▼'} {Math.abs(delta).toFixed(1)}%
            </span>
          )}
          {sub}
        </div>
        {spark && <div style={{ width: 80 }}><Spark data={spark} color={delta >= 0 ? '#00C896' : '#EF4444'} /></div>}
      </div>
    </div>
  );
}

// Section header
function SectionHeader({ eyebrow, title, sub, actions }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 18, flexWrap: 'wrap' }}>
      <div>
        {eyebrow && <div className="h-eyebrow">{eyebrow}</div>}
        <div className="h-title">{title}</div>
        {sub && <div className="h-sub">{sub}</div>}
      </div>
      {actions && <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{actions}</div>}
    </div>
  );
}

// ===== AI Drawer =====
function AIDrawer({ open, onClose, role }) {
  const greetings = {
    admin: '¡Hola Andrés! Soy AgroAI Command. ¿Sobre qué necesitás visibilidad hoy?',
    operator: 'Buen día. Soy tu agente operativo. ¿Querés que priorice tus tareas?',
    maintenance: 'Hola. Te ayudo a planificar mantenimiento preventivo y correctivo.',
    investor: 'Hola Tomás. Soy tu Asesor AgroAI. ¿Querés un resumen de tu cartera?',
    vet: 'Hola Dr. Aguirre. Soy AgroAI Vet. ¿Querés que revise los casos críticos de hoy?',
  };
  const suggestions = {
    admin: [
      '¿Qué lotes están en riesgo esta semana?',
      'Simulá escenario pesimista, base y optimista',
      'Generame un informe para inversores',
      '¿Qué impacto tendría +15% en costo del maíz?',
      'Comparame Lote 001 vs Lote 003',
    ],
    operator: [
      '¿Qué animales requieren atención hoy?',
      '¿Qué corral tiene peor conversión?',
      'Generame resumen operativo del día',
      'Detectá animales con comportamiento anormal',
    ],
    maintenance: [
      '¿Qué preventivos vencen esta semana?',
      'Priorizá órdenes según impacto productivo',
      'Detectá patrones de fallas',
    ],
    investor: [
      '¿Cómo está mi inversión hoy?',
      '¿Cuándo cobraría el Lote BYC-001?',
      'Explicame este lote en palabras simples',
      'Compará mis lotes',
      '¿Conviene reinvertir?',
    ],
    vet: [
      '¿Qué animales requieren atención hoy?',
      '¿Hay riesgo de brote en algún corral?',
      'Priorizá mi recorrida sanitaria',
      '¿Qué tratamientos vencen hoy?',
      'Generá reporte sanitario semanal',
    ],
  };
  const responses = {
    'lotes en riesgo': {
      text: 'Detecté 2 lotes con desvíos relevantes esta semana:',
      cards: [
        { title: 'BYC-003 — Brangus Premium', body: 'Atraso de 6 días en curva de peso. Conversión alimenticia 7.2 (target 6.6). Margen estimado en riesgo: −1.8 pp.', tag: 'Moderado', tagColor: 'badge-gold' },
        { title: 'BYC-002 — Novillito Exportación', body: 'En fondeo. Sensibilidad alta al precio del maíz (+11% último mes). Recalcular rentabilidad objetivo.', tag: 'Operativo', tagColor: 'badge-blue' },
      ],
      actions: ['Abrir caso operativo', 'Recalcular margen', 'Notificar operador'],
    },
    'cómo está mi inversión': {
      text: 'Tu cartera vale hoy USD 27.420 — un 10,6 % por encima de tu capital invertido. Estás dentro del escenario base proyectado.',
      cards: [
        { title: 'BYC-001 Angus 001', body: '58 % del ciclo completado. Rentabilidad proyectada: 14,1 %. Próximo evento: pesada del 10/06.', tag: 'En curso', tagColor: 'badge-green' },
        { title: 'BYC-005 Hereford 005', body: 'Ciclo finalizado. Liquidación aprobada para el 04/06 — USD 4.090.', tag: 'Liquidación', tagColor: 'badge-gold' },
      ],
      actions: ['Ver detalle Lote 001', 'Ver liquidación', 'Descargar resumen PDF'],
    },
    'simulá escenario': {
      text: 'Comparativa para portfolio actual (USD 2.4M administrados):',
      cards: [
        { title: 'Pesimista', body: '−11 % precio carne, +15 % alimento, ADG −0.2 kg/día. Rentabilidad: 6,2 %.', tag: 'Pesimista', tagColor: 'badge-red' },
        { title: 'Base', body: 'Condiciones actuales. Rentabilidad: 18,4 %. Margen operativo 22,6 %.', tag: 'Base', tagColor: 'badge-blue' },
        { title: 'Optimista', body: '+8 % precio carne, −5 % alimento, ADG +0.1 kg/día. Rentabilidad: 26,1 %.', tag: 'Optimista', tagColor: 'badge-green' },
      ],
      actions: ['Ver gráfico', 'Exportar a PDF', 'Compartir con inversores'],
    },
    'maíz': {
      text: 'Simulación: +15 % en costo del maíz aplicado a los 9 lotes activos.',
      cards: [
        { title: 'Impacto en margen', body: 'El margen operativo pasa de 22,6 % a 18,9 % (−3,7 pp). Lotes en fondeo se ven más afectados (002, 006).', tag: 'Sensibilidad', tagColor: 'badge-gold' },
        { title: 'Acciones recomendadas', body: 'Cerrar precio adelantado en proveedor central. Revalidar rentabilidad objetivo de oportunidades en fondeo antes de captar nuevos inversores.', tag: 'Recomendación', tagColor: 'badge-blue' },
      ],
      actions: ['Aplicar a simulador', 'Renegociar contrato', 'Ajustar oportunidades'],
    },
  };

  const [messages, setMessages] = _useState([{ kind: 'ai', text: greetings[role] }]);
  const [input, setInput] = _useState('');
  const scroller = _useRef(null);
  _useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
  }, [messages, open]);

  const matchResponse = (q) => {
    const k = Object.keys(responses).find(x => q.toLowerCase().includes(x));
    return responses[k];
  };

  const send = (text) => {
    if (!text.trim()) return;
    setMessages(m => [...m, { kind: 'user', text }]);
    setInput('');
    setTimeout(() => {
      const resp = matchResponse(text) || {
        text: 'Procesé tu consulta. Estoy preparando un análisis con los datos del lote, evolución reciente y comparación de escenarios. Aquí tenés un resumen ejecutivo:',
        cards: [
          { title: 'Resumen de cartera', body: `Capital administrado: USD ${(MOCK.kpisAdmin.capitalAdministrado/1e6).toFixed(2)}M. Rentabilidad proyectada: 18,4 %. 9 lotes activos, 3 en liquidación.`, tag: 'Estado', tagColor: 'badge-green' },
          { title: 'Próxima decisión clave', body: 'Aprobar liquidación de Lote BYC-005 antes del 04/06.', tag: 'Acción', tagColor: 'badge-gold' },
        ],
        actions: ['Ver más detalle', 'Generar reporte', 'Hablar con humano'],
      };
      setMessages(m => [...m, { kind: 'ai', ...resp }]);
    }, 450);
  };

  return (
    <>
      {open && <div style={{ position: 'fixed', inset: 0, background: 'rgba(7,26,45,.25)', zIndex: 55 }} onClick={onClose} />}
      <div className={`ai-drawer ${open ? 'open' : ''}`}>
        <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #071A2D, #00A878)', color: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon.ai size={18} />
            </div>
            <div>
              <div className="display" style={{ fontSize: 14.5, fontWeight: 600 }}>
                {role === 'investor' ? 'Mi Asesor AgroAI' : role === 'vet' ? 'AgroAI Vet' : 'AgroAI Command Center'}
              </div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: 999, background: '#00C896' }} /> Online · Modelo predictivo + LLM
              </div>
            </div>
          </div>
          <button className="btn-ghost" style={{ padding: 6, borderRadius: 8 }} onClick={onClose}><Icon.x size={16} /></button>
        </div>
        <div ref={scroller} style={{ flex: 1, padding: 16, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {messages.map((m, i) => (
            <div key={i} className={`ai-msg ${m.kind} fade-in`}>
              <div>{m.text}</div>
              {m.cards && (
                <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {m.cards.map((c, j) => (
                    <div key={j} style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 10, padding: 12 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--ink)' }}>{c.title}</div>
                        <span className={`badge ${c.tagColor}`}>{c.tag}</span>
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--ink-3)', lineHeight: 1.55 }}>{c.body}</div>
                    </div>
                  ))}
                </div>
              )}
              {m.actions && (
                <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {m.actions.map((a, j) => (
                    <button key={j} className="btn btn-secondary btn-sm">{a}</button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div style={{ padding: 12, borderTop: '1px solid var(--line)', background: 'var(--bg-card)' }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 10, overflowX: 'auto' }} className="no-scrollbar">
            {(suggestions[role] || []).map((s, i) => (
              <button key={i} className="btn btn-secondary btn-sm" style={{ flexShrink: 0 }} onClick={() => send(s)}>{s}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              className="input"
              placeholder="Preguntá en lenguaje natural…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send(input)}
            />
            <button className="btn btn-primary" onClick={() => send(input)}><Icon.send size={14} /></button>
          </div>
        </div>
      </div>
    </>
  );
}

// ===== Modal =====
function Modal({ open, onClose, title, sub, children, footer, maxWidth = 720 }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal fade-in" onClick={e => e.stopPropagation()} style={{ maxWidth }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div className="display" style={{ fontSize: 18, fontWeight: 600 }}>{title}</div>
            {sub && <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 4 }}>{sub}</div>}
          </div>
          <button className="btn-ghost" style={{ padding: 8, borderRadius: 8 }} onClick={onClose}><Icon.x size={16} /></button>
        </div>
        <div style={{ padding: 24 }}>{children}</div>
        {footer && <div style={{ padding: '16px 24px', borderTop: '1px solid var(--line)', background: '#F8FAFC', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>{footer}</div>}
      </div>
    </div>
  );
}

// Brand row (3 logos)
function BrandRow({ light = false }) {
  const labelStyle = {
    fontSize: 10.5,
    textTransform: 'uppercase',
    letterSpacing: '.15em',
    color: light ? '#a5b3bb' : 'var(--ink-4)',
    fontWeight: 500,
    whiteSpace: 'nowrap',
  };
  const chipStyle = {
    height: 78,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '10px 22px',
    background: '#fff',
    borderRadius: 14,
    border: light ? '1px solid rgba(255,255,255,.10)' : '1px solid var(--line)',
    boxShadow: light ? '0 6px 24px rgba(0,0,0,.22)' : '0 2px 6px rgba(15,20,24,.05)',
    flexShrink: 0,
  };
  const imgStyle = { width: 'auto', display: 'block' };
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap', justifyContent: 'center' }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16 }}>
        <div style={labelStyle}>Impulsado por</div>
        <div style={chipStyle}>
          <img src="assets/logo-campoamigo.png" alt="CampoAmigo" style={{ ...imgStyle, height: 58 }} />
        </div>
        <div style={chipStyle}>
          <img src="assets/logo-agrocomex.png" alt="AgroComex" style={{ ...imgStyle, height: 60 }} />
        </div>
      </div>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 1, height: 48, background: light ? 'rgba(255,255,255,.18)' : 'var(--line)' }} />
        <div style={labelStyle}>Desarrollado por</div>
        <img src="assets/logo-goodapps-blue.png" alt="GoodApps" style={{ height: 30, filter: light ? 'brightness(0) invert(1)' : 'none', opacity: light ? .95 : 1 }} />
      </div>
    </div>
  );
}

Object.assign(window, { Logo, RoleBadge, Sidebar, Topbar, KPI, SectionHeader, AIDrawer, Modal, BrandRow });
