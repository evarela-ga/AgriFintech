// BeefYield Club — Investor Experience Hub
// Gamification layer for the Investor role: levels, AgroPoints, missions,
// achievements, benefits, productive cycle, roadmap, community.

// ============== DATA ==============
const CLUB = {
  level: {
    current: 'Inversor Ganadero',
    currentIdx: 2,
    points: 1840,
    nextLevel: 'Socio Productivo',
    nextAt: 2500,
    streakWeeks: 6,
    tier: 'silver',
  },
  levels: [
    { name: 'Explorador Agro', min: 0, icon: 'eye', desc: 'Usuario registrado. Explorá oportunidades y simulá.', benefits: ['Simulador básico', 'Contenido educativo', 'Acceso a marketplace'] },
    { name: 'Primer Corral', min: 200, icon: 'cow', desc: 'Realizaste tu primera inversión.', benefits: ['Reportes básicos', 'Seguimiento de tu primer lote', 'Insignia inicial'] },
    { name: 'Inversor Ganadero', min: 1000, icon: 'lote', desc: 'Más de una inversión activa. Diversificación inicial.', benefits: ['Alertas personalizadas', 'Análisis avanzado', 'Pre-acceso 12 hs a oportunidades'] },
    { name: 'Socio Productivo', min: 2500, icon: 'spark', desc: 'Inversión recurrente o reinversión de liquidaciones.', benefits: ['Reportes premium', 'Webinars exclusivos', 'Comisión de gestión bonificada', 'Eventos del ecosistema'] },
    { name: 'Inversor Estratégico', min: 5000, icon: 'trend', desc: 'Ticket alto o participación institucional.', benefits: ['Oportunidades privadas', 'Reuniones con operador', 'Análisis a medida', 'Co-inversión'] },
    { name: 'Partner AgroCapital', min: 10000, icon: 'shield', desc: 'Inversor estratégico fundador del ecosistema.', benefits: ['Cupos preferenciales en cada emisión', 'Informes ejecutivos', 'Beneficios diferenciales', 'Visita a feedlot'] },
  ],
  missions: [
    { id: 'm1', cat: 'Inicio', title: 'Completá tu perfil', desc: 'Sumá tu información personal y preferencias.', time: '3 min', points: 60, status: 'done' },
    { id: 'm2', cat: 'Inicio', title: 'Verificación KYC', desc: 'Subí documento y selfie. Habilita inversión real.', time: '5 min', points: 200, status: 'done' },
    { id: 'm3', cat: 'Inicio', title: 'Simulá una inversión', desc: 'Usá el simulador antes de invertir.', time: '2 min', points: 80, status: 'done' },
    { id: 'm4', cat: 'Educativa', title: 'Qué es un feedlot', desc: 'Video corto · 4 min. Comprendé el ciclo productivo.', time: '4 min', points: 60, status: 'done' },
    { id: 'm5', cat: 'Educativa', title: 'Cómo se calcula la rentabilidad', desc: 'Conversión, margen, costo por kg producido.', time: '6 min', points: 80, status: 'in_progress', progress: 50 },
    { id: 'm6', cat: 'Educativa', title: 'Riesgos del negocio ganadero', desc: 'Sanitarios, comerciales, regulatorios y climáticos.', time: '5 min', points: 100, status: 'open' },
    { id: 'm7', cat: 'Educativa', title: 'Trazabilidad y tokenización', desc: 'Cómo funciona el pasaporte digital del lote.', time: '5 min', points: 80, status: 'open' },
    { id: 'm8', cat: 'Educativa', title: 'Escenarios conservador, base y optimista', desc: 'Aprendé a interpretar las proyecciones.', time: '4 min', points: 60, status: 'open' },
    { id: 'm9', cat: 'Seguimiento', title: 'Revisar evolución del lote', desc: 'Mirá la curva de engorde de tus lotes activos.', time: '3 min', points: 40, status: 'done' },
    { id: 'm10', cat: 'Seguimiento', title: 'Pasaporte digital del lote', desc: 'Revisá la trazabilidad on-chain.', time: '4 min', points: 60, status: 'done' },
    { id: 'm11', cat: 'Seguimiento', title: 'Último reporte mensual', desc: 'Reporte de mayo · contiene novedades del operador.', time: '6 min', points: 60, status: 'open' },
    { id: 'm12', cat: 'Seguimiento', title: 'Consultá al agente IA', desc: 'Pedile resumen, comparación o explicación.', time: '2 min', points: 40, status: 'open' },
    { id: 'm13', cat: 'Diversificación', title: 'Comparar dos oportunidades', desc: 'Usá el comparador en oportunidades abiertas.', time: '5 min', points: 80, status: 'open' },
    { id: 'm14', cat: 'Diversificación', title: 'Distribuí entre plazos distintos', desc: 'Reducí concentración temporal.', time: '8 min', points: 120, status: 'open' },
    { id: 'm15', cat: 'Diversificación', title: 'Evaluar reinversión responsable', desc: 'Usá el simulador con tu próxima liquidación.', time: '5 min', points: 100, status: 'open' },
    { id: 'm16', cat: 'Comunidad', title: 'Webinar mercado ganadero', desc: 'Miércoles 04 jun · 18:00 hs.', time: '45 min', points: 150, status: 'open' },
    { id: 'm17', cat: 'Comunidad', title: 'Entrevista con operador', desc: 'Conocé al equipo del feedlot Córdoba Norte.', time: '12 min', points: 80, status: 'done' },
    { id: 'm18', cat: 'Comunidad', title: 'Recomendá la plataforma', desc: 'Invitá un inversor calificado de tu red.', time: '2 min', points: 200, status: 'open' },
  ],
  achievements: [
    { id: 'a1', name: 'Primer Inversor', desc: 'Realizaste tu primera inversión.', icon: 'cow', rarity: 'común', got: '20/01/2026' },
    { id: 'a2', name: 'Perfil Verificado', desc: 'Completaste KYC con éxito.', icon: 'shield', rarity: 'común', got: '15/01/2026' },
    { id: 'a3', name: 'Analista Responsable', desc: 'Simulaste antes de invertir.', icon: 'spark', rarity: 'común', got: '18/01/2026' },
    { id: 'a4', name: 'Seguidor de Trazabilidad', desc: 'Revisaste el pasaporte digital del lote.', icon: 'hash', rarity: 'especial', got: '14/03/2026' },
    { id: 'a5', name: 'Inversor Diversificado', desc: 'Participaste en más de un lote.', icon: 'lote', rarity: 'especial', got: '12/02/2026' },
    { id: 'a6', name: 'Capital Paciente', desc: 'Mantuviste una inversión hasta el cierre del ciclo.', icon: 'check', rarity: 'premium', got: '22/04/2026' },
    { id: 'a7', name: 'Visión Exportadora', desc: 'Invertiste en un lote con destino exportación.', icon: 'globe', rarity: 'especial', locked: false, got: '12/02/2026' },
    { id: 'a8', name: 'Reinversor Inteligente', desc: 'Reinvertiste una liquidación tras usar el simulador.', icon: 'trend', rarity: 'premium', locked: true },
    { id: 'a9', name: 'Inversor Educado', desc: 'Completaste 8 módulos educativos.', icon: 'doc', rarity: 'premium', locked: true, progress: '4 / 8' },
    { id: 'a10', name: 'Partner Fundador', desc: 'Inversor estratégico fundador del ecosistema.', icon: 'sparkle', rarity: 'fundador', locked: true },
  ],
  benefits: [
    { cat: 'Acceso', title: 'Pre-acceso 12 hs a nuevas emisiones', desc: 'Ves las oportunidades antes que el marketplace público.', state: 'Disponible', icon: 'eye' },
    { cat: 'Acceso', title: 'Reportes premium mensuales', desc: 'Análisis sectorial + sensibilidad de tu portafolio.', state: 'Próximo nivel', icon: 'doc' },
    { cat: 'Acceso', title: 'Cupos preferenciales en lotes limitados', desc: 'Reserva de ticket en oportunidades con cupo restringido.', state: 'Inversor Estratégico', icon: 'shield' },
    { cat: 'Económico', title: 'Comisión de gestión bonificada', desc: '−0,3 pp en la próxima inversión (vence en 30 días).', state: 'Disponible', icon: 'dollar' },
    { cat: 'Económico', title: 'Bonus por reinversión', desc: '+50 AgroPoints al reinvertir tu próxima liquidación.', state: 'Requiere reinversión', icon: 'spark' },
    { cat: 'Económico', title: 'Beneficio referido validado', desc: 'USD 25 en AgroPoints por cada inversor validado.', state: 'Disponible', icon: 'users' },
    { cat: 'Experiencial', title: 'Visita al Feedlot Córdoba Norte', desc: 'Recorrida guiada con el equipo operador.', state: 'Socio Productivo', icon: 'pin' },
    { cat: 'Experiencial', title: 'Certificado digital de participación', desc: 'NFT verificable por cada ciclo completado.', state: 'Disponible', icon: 'hash' },
    { cat: 'Experiencial', title: 'Invitación a eventos AgroComex / CampoAmigo', desc: 'Networking con productores y operadores.', state: 'Próximo nivel', icon: 'globe' },
    { cat: 'Educativo', title: 'Curso "Inversión ganadera responsable"', desc: '5 módulos · 2 hs · certificado al finalizar.', state: 'Disponible', icon: 'doc' },
    { cat: 'Educativo', title: 'Newsletter de mercado premium', desc: 'Semanal · análisis de precio carne, maíz y FX.', state: 'Disponible', icon: 'mail' },
    { cat: 'Educativo', title: 'Análisis mensual del operador', desc: 'Comentarios técnicos del responsable del feedlot.', state: 'Próximo nivel', icon: 'cow' },
  ],
  cycle: {
    title: 'Lote Angus 001 · BYC-001',
    overallPct: 58,
    daysLeft: 86,
    adg: 1.52,
    yieldPartial: 14.1,
    stages: [
      { n: 1, label: 'Fondeo abierto', when: '14 ene', status: 'done', pct: 100, metric: 'USD 482k objetivo', explain: 'Suscripción de inversores hasta completar el monto.', evidence: 'Whitepaper · Contrato' },
      { n: 2, label: 'Lote financiado', when: '12 feb', status: 'done', pct: 100, metric: '100% suscripto', explain: '128 inversores aportaron capital.', evidence: 'Acta de cierre' },
      { n: 3, label: 'Compra de animales', when: '14 feb', status: 'done', pct: 100, metric: '320 cabezas · Angus', explain: 'Selección y compra del lote en origen.', evidence: 'DTe + factura' },
      { n: 4, label: 'Ingreso al feedlot', when: '16 feb', status: 'done', pct: 100, metric: 'Córdoba Norte · C-04/07/08', explain: 'Asignación de corrales y registro inicial.', evidence: 'Hash 0xc81…772' },
      { n: 5, label: 'Adaptación', when: '17–24 feb', status: 'done', pct: 100, metric: '7 días', explain: 'Período inicial de aclimatación y plan sanitario.', evidence: 'Plan vet. Dr. Aguirre' },
      { n: 6, label: 'Engorde activo', when: 'Hoy', status: 'current', pct: 64, metric: 'Peso 348 / 460 kg · ADG 1,52', explain: 'Tu inversión está en la fase productiva principal.', evidence: '3 pesadas registradas' },
      { n: 7, label: 'Control sanitario continuo', when: 'Mensual', status: 'current', pct: 60, metric: 'Mortandad 0,4%', explain: 'Controles veterinarios programados.', evidence: 'Auditoría 20/05' },
      { n: 8, label: 'Terminación', when: '20 ago est.', status: 'pending', pct: 0, metric: 'Peso obj. 460 kg', explain: 'Última fase antes de la venta.', evidence: '—' },
      { n: 9, label: 'Venta', when: '28 ago est.', status: 'pending', pct: 0, metric: 'Frigorífico exportador', explain: 'Comercialización de la hacienda terminada.', evidence: '—' },
      { n: 10, label: 'Faena / exportación', when: '04 sep est.', status: 'pending', pct: 0, metric: 'Destino UE', explain: 'Faena en frigorífico habilitado.', evidence: '—' },
      { n: 11, label: 'Cobro', when: '15 sep est.', status: 'pending', pct: 0, metric: 'USD esperados', explain: 'Cobro de la operación al frigorífico.', evidence: '—' },
      { n: 12, label: 'Liquidación al inversor', when: '20 sep est.', status: 'pending', pct: 0, metric: 'Distribución proporcional', explain: 'Pago a tu cuenta BYC.', evidence: '—' },
    ],
  },
  roadmap: [
    { step: 'Conocer el modelo', icon: 'eye', status: 'done', reward: '+40 AgroPoints', detail: 'Recorriste landing + video introductorio.' },
    { step: 'Validar identidad (KYC)', icon: 'shield', status: 'done', reward: '+200 AgroPoints · Insignia Perfil Verificado', detail: 'Documento + selfie aprobados.' },
    { step: 'Simular inversión', icon: 'spark', status: 'done', reward: '+80 AgroPoints', detail: 'Usaste el simulador con 3 escenarios.' },
    { step: 'Primera inversión', icon: 'cow', status: 'done', reward: 'Insignia Primer Inversor', detail: 'BYC-001 · USD 12.000 · 20 ene 2026.' },
    { step: 'Seguir trazabilidad', icon: 'hash', status: 'done', reward: 'Insignia Seguidor de Trazabilidad', detail: 'Revisaste el pasaporte digital del lote.' },
    { step: 'Leer reporte mensual', icon: 'doc', status: 'current', reward: '+60 AgroPoints', detail: 'Reporte de mayo disponible para revisar.' },
    { step: 'Diversificar', icon: 'lote', status: 'current', reward: 'Insignia Inversor Diversificado · ✓ desbloqueada parcialmente', detail: 'Ya tenés 3 lotes. Probá distintos plazos.' },
    { step: 'Recibir primera liquidación', icon: 'dollar', status: 'pending', reward: '+150 AgroPoints', detail: 'Próxima: BYC-005 · 04 jun.' },
    { step: 'Reinvertir responsablemente', icon: 'trend', status: 'pending', reward: 'Insignia Reinversor Inteligente · subida a Socio Productivo', detail: 'Simulá antes de decidir.' },
    { step: 'Oportunidades premium', icon: 'sparkle', status: 'pending', reward: 'Pre-acceso a lotes privados', detail: 'Disponible al alcanzar Inversor Estratégico.' },
  ],
  community: [
    { tag: 'Webinar', title: 'Cómo se calcula la rentabilidad en feedlot', when: 'Miércoles 04 jun · 18:00', speaker: 'M. Quiroga + AgroAI', points: 150, icon: 'play' },
    { tag: 'Informe', title: 'Precio de maíz y carne: impacto en márgenes', when: 'Publicado 22 may', speaker: 'Equipo AgroComex', points: 60, icon: 'doc' },
    { tag: 'Visita', title: 'Recorrida Feedlot Córdoba Norte', when: 'Sábado 14 jun · 10:00', speaker: 'Cupo limitado · Socio Productivo+', points: 200, icon: 'pin' },
    { tag: 'Encuesta', title: '¿Qué oportunidades querés ver?', when: 'Cierra el 30 may', speaker: 'Producto BeefYield', points: 40, icon: 'spark' },
    { tag: 'Historia', title: 'Lote BYC-099 cerró con 19,2% real', when: '18 may', speaker: 'Caso de éxito', points: 30, icon: 'trend' },
    { tag: 'Comunidad', title: 'AMA con el equipo fundador', when: 'Jueves 12 jun · 19:00', speaker: 'AgroComex + GoodApps', points: 100, icon: 'users' },
  ],
};

// ============== INVESTOR LEVEL CHIP (drop-in for dashboard) ==============
function LevelChip({ onOpen }) {
  const lvl = CLUB.level;
  const idx = lvl.currentIdx;
  const cur = CLUB.levels[idx];
  const next = CLUB.levels[idx + 1];
  const progress = ((lvl.points - cur.min) / (next.min - cur.min) * 100).toFixed(0);
  return (
    <div className="card card-pad" style={{ cursor: 'pointer', background: 'linear-gradient(135deg, #F8FAFC 0%, #fff 100%)', border: '1px solid var(--line)' }} onClick={onOpen}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <LevelBadge level={idx} size={48} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="badge badge-gold">Nivel {idx + 1}</span>
            <span style={{ fontSize: 13, fontWeight: 600 }}>{cur.name}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
            <div className="progress-track" style={{ flex: 1 }}>
              <div className="progress-fill gold" style={{ width: `${progress}%` }} />
            </div>
            <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{lvl.points} / {next.min}</div>
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 4 }}>
            {next.min - lvl.points} AgroPoints para alcanzar <strong style={{ color: 'var(--ink-2)' }}>{next.name}</strong>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
          <div className="mono" style={{ fontSize: 18, fontWeight: 600, color: 'var(--gold)' }}>{lvl.points.toLocaleString()}</div>
          <div style={{ fontSize: 10, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.08em' }}>AgroPoints</div>
        </div>
      </div>
    </div>
  );
}

// ============== LEVEL BADGE ICON ==============
function LevelBadge({ level = 0, size = 56 }) {
  // Hex outer ring with gem inside; color varies by tier
  const tiers = [
    { bg: '#E7DFCB', ring: '#B5A57C', icon: '#7d6d3c' },           // bronze
    { bg: '#DDD3B5', ring: '#A39263', icon: '#5e4e28' },           // bronze 2
    { bg: '#CFCFD3', ring: '#8E8E94', icon: '#3a3a40' },           // silver
    { bg: '#C2DAD1', ring: '#5B9082', icon: '#00A878' },           // green
    { bg: '#E7D6A6', ring: '#F5A524', icon: '#5b3f0a' },           // gold
    { bg: 'linear-gradient(135deg, #C9A24B, #f2d780)', ring: '#a07a26', icon: '#3d2c08' }, // premium
  ];
  const t = tiers[Math.min(level, tiers.length - 1)];
  const ic = ['eye','cow','lote','spark','trend','shield'][Math.min(level, 5)];
  const II = Icon[ic];
  return (
    <div style={{
      width: size, height: size,
      background: t.bg,
      borderRadius: 14,
      border: `1.5px solid ${t.ring}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: t.icon, flexShrink: 0,
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6), 0 2px 6px rgba(15,20,24,.08)',
      position: 'relative',
    }}>
      <II size={size * 0.42} />
      <div style={{
        position: 'absolute', bottom: -6, right: -6,
        width: 22, height: 22, borderRadius: 999,
        background: '#00A878', color: '#38BDF8',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 11, fontWeight: 700, border: '2px solid #fff',
      }}>{level + 1}</div>
    </div>
  );
}

// ============== CLUB HUB (tabbed main screen) ==============
function ClubHub({ goView }) {
  const [tab, setTab] = useState('overview');
  const tabs = [
    { id: 'overview', label: 'Resumen', icon: 'dashboard' },
    { id: 'missions', label: 'Misiones', icon: 'check' },
    { id: 'achievements', label: 'Logros', icon: 'sparkle' },
    { id: 'benefits', label: 'Beneficios', icon: 'gold' /* fallback */ },
    { id: 'cycle', label: 'Mi Ciclo', icon: 'cow' },
    { id: 'roadmap', label: 'Mi Ruta', icon: 'trend' },
    { id: 'community', label: 'Comunidad', icon: 'users' },
  ];

  return (
    <div>
      <SectionHeader
        eyebrow="BeefYield Club · Investor Experience Hub"
        title="Tu camino como inversor ganadero"
        sub="Progreso, beneficios y educación responsable. Sin promesas, con datos reales."
        actions={
          <>
            <button className="btn btn-secondary"><Icon.bell size={14}/> Notificaciones</button>
            <button className="btn btn-dark" onClick={() => goView('inv-ai')}><Icon.ai size={14}/> AgroAI Coach</button>
          </>
        }
      />

      {/* Hero card */}
      <ClubHeroCard onAction={(a) => { if (a === 'missions') setTab('missions'); if (a === 'benefits') setTab('benefits'); }} />

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginTop: 18, borderBottom: '1px solid var(--line)', overflowX: 'auto' }} className="no-scrollbar">
        {tabs.map(t => {
          const II = Icon[t.icon] || Icon.sparkle;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: '12px 16px',
              fontSize: 13,
              color: tab === t.id ? 'var(--ink)' : 'var(--ink-3)',
              fontWeight: tab === t.id ? 600 : 500,
              borderBottom: tab === t.id ? '2px solid var(--green-700)' : '2px solid transparent',
              display: 'flex', alignItems: 'center', gap: 8,
              whiteSpace: 'nowrap',
            }}>
              <II size={14} /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 fade-in" key={tab}>
        {tab === 'overview' && <ClubOverview goTab={setTab} />}
        {tab === 'missions' && <MissionsBoard />}
        {tab === 'achievements' && <AchievementsGrid />}
        {tab === 'benefits' && <BenefitsCatalog />}
        {tab === 'cycle' && <CycleProgressView />}
        {tab === 'roadmap' && <RoadmapView />}
        {tab === 'community' && <CommunityFeed />}
      </div>
    </div>
  );
}

// Hero card
function ClubHeroCard({ onAction }) {
  const lvl = CLUB.level;
  const cur = CLUB.levels[lvl.currentIdx];
  const next = CLUB.levels[lvl.currentIdx + 1];
  const progress = ((lvl.points - cur.min) / (next.min - cur.min) * 100);
  const doneMissions = CLUB.missions.filter(m => m.status === 'done').length;
  const totalMissions = CLUB.missions.length;
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr' }}>
        <div style={{ padding: 28, background: 'linear-gradient(140deg, #071A2D 0%, #00845C 100%)', color: '#fff', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: -80, top: -80, width: 260, height: 260, background: 'radial-gradient(circle, rgba(245,165,36,.20), transparent 70%)' }} />
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 18, position: 'relative' }}>
            <LevelBadge level={lvl.currentIdx} size={72} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.14em', color: '#38BDF8' }}>Nivel {lvl.currentIdx + 1} · {cur.name}</div>
              <div className="display" style={{ fontSize: 30, fontWeight: 600, marginTop: 4, letterSpacing: '-0.02em' }}>Tomás Iglesias</div>
              <div style={{ fontSize: 13, color: '#7CDDB6', marginTop: 4 }}>{cur.desc}</div>
            </div>
          </div>

          <div style={{ marginTop: 24, position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: '#a5b3bb', marginBottom: 8 }}>
              <span>Progreso hacia <strong style={{ color: '#fff' }}>{next.name}</strong></span>
              <span className="mono">{lvl.points.toLocaleString()} / {next.min.toLocaleString()} AgroPoints</span>
            </div>
            <div style={{ height: 10, borderRadius: 999, background: 'rgba(255,255,255,.10)', overflow: 'hidden' }}>
              <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg, #C9A24B, #f2d780)', borderRadius: 999 }} />
            </div>
            <div style={{ fontSize: 11, color: '#7d8c95', marginTop: 6 }}>
              {next.min - lvl.points} AgroPoints para subir de nivel · próximas misiones recomendadas: {CLUB.missions.filter(m => m.status === 'open').slice(0,2).map(m => m.title).join(' · ')}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginTop: 24 }}>
            <HeroStat l="AgroPoints" v={lvl.points.toLocaleString()} sub="+240 este mes" />
            <HeroStat l="Misiones" v={`${doneMissions}/${totalMissions}`} sub={`${totalMissions - doneMissions} pendientes`} />
            <HeroStat l="Insignias" v={`${CLUB.achievements.filter(a => !a.locked).length}/${CLUB.achievements.length}`} sub="6 desbloqueadas" />
            <HeroStat l="Racha resp." v={`${lvl.streakWeeks} sem`} sub="Seguimiento semanal" />
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 22 }}>
            <button className="btn btn-gold btn-sm" onClick={() => onAction('missions')}>Ver misiones recomendadas <Icon.arrowRight size={12}/></button>
            <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,.08)', color: '#fff', border: '1px solid rgba(255,255,255,.18)' }} onClick={() => onAction('benefits')}>Beneficios disponibles</button>
          </div>
        </div>

        {/* Side: next benefits */}
        <div style={{ padding: 28 }}>
          <div className="h-eyebrow">Próximos beneficios al subir</div>
          <div className="display" style={{ fontSize: 18, fontWeight: 600, marginTop: 6 }}>{next.name}</div>
          <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 4 }}>{next.desc}</div>

          <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {next.benefits.map((b, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 10, background: 'var(--bg-sand)', borderRadius: 10 }}>
                <div style={{ width: 26, height: 26, borderRadius: 8, background: '#fff', color: 'var(--green-800)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.check size={13}/></div>
                <div style={{ fontSize: 12.5, fontWeight: 500 }}>{b}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 18, padding: 14, background: 'var(--green-50)', borderRadius: 10, border: '1px solid #cfe2d7' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <Icon.ai size={14} />
              <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.55 }}>
                <strong>AgroAI Coach:</strong> Si completás los 3 módulos educativos abiertos esta semana, subís a <strong>{next.name}</strong> antes de tu próxima liquidación (4 de junio).
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroStat({ l, v, sub }) {
  return (
    <div style={{ padding: 12, background: 'rgba(255,255,255,.06)', borderRadius: 10, border: '1px solid rgba(255,255,255,.06)' }}>
      <div style={{ fontSize: 10, color: '#a5b3bb', textTransform: 'uppercase', letterSpacing: '.08em' }}>{l}</div>
      <div className="display" style={{ fontSize: 22, fontWeight: 600, marginTop: 4 }}>{v}</div>
      <div style={{ fontSize: 10.5, color: '#7d8c95', marginTop: 2 }}>{sub}</div>
    </div>
  );
}

// ============== OVERVIEW TAB ==============
function ClubOverview({ goTab }) {
  const recommended = CLUB.missions.filter(m => m.status === 'open').slice(0, 4);
  const recentAch = CLUB.achievements.filter(a => !a.locked).slice(0, 4);
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
        <div className="card card-pad-lg">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="display" style={{ fontSize: 16, fontWeight: 600 }}>Misiones recomendadas para vos</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>Curadas por AgroAI Coach según tu nivel y portafolio</div>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => goTab('missions')}>Ver todas <Icon.arrowRight size={12}/></button>
          </div>
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {recommended.map(m => <MissionRow key={m.id} m={m} compact />)}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card card-pad">
            <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Racha responsable</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>Por revisar tus reportes y trazabilidad cada semana</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 16 }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: 'linear-gradient(135deg, #C9A24B, #f2d780)', color: '#3d2c08', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'Plus Jakarta Sans', fontWeight: 700 }}>
                <div style={{ fontSize: 24, lineHeight: 1 }}>{CLUB.level.streakWeeks}</div>
                <div style={{ fontSize: 9, marginTop: 2, letterSpacing: '.06em' }}>SEM</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>{CLUB.level.streakWeeks} semanas de seguimiento</div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 4, lineHeight: 1.5 }}>+50 AgroPoints por semana · próxima recompensa: webinar premium a las 8 semanas.</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4, marginTop: 14 }}>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} style={{ flex: 1, height: 6, borderRadius: 999, background: i < CLUB.level.streakWeeks ? '#F5A524' : 'var(--bg-muted)' }} />
              ))}
            </div>
          </div>

          <div className="card card-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Últimas insignias</div>
              <button className="btn btn-ghost btn-sm" onClick={() => goTab('achievements')}>Ver todas</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 12 }}>
              {recentAch.map(a => <AchievementMini key={a.id} a={a} />)}
            </div>
          </div>
        </div>
      </div>

      {/* Productive cycle preview */}
      <div className="card card-pad-lg mt-4">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div className="display" style={{ fontSize: 16, fontWeight: 600 }}>Mi Ciclo Productivo · {CLUB.cycle.title}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>Tu inversión está en la etapa 6 de 12: <strong>Engorde activo</strong></div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => goTab('cycle')}>Ver ciclo completo <Icon.arrowRight size={12}/></button>
        </div>
        <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          <Mini label="Avance productivo" value={`${CLUB.cycle.overallPct}%`} />
          <Mini label="Días restantes" value={`${CLUB.cycle.daysLeft} d`} />
          <Mini label="ADG promedio" value={`${CLUB.cycle.adg} kg/d`} />
          <Mini label="Rend. parcial" value={`+${CLUB.cycle.yieldPartial}%`} />
        </div>
        <div style={{ marginTop: 18 }}>
          <CycleProgressBar pct={CLUB.cycle.overallPct} />
        </div>
      </div>

      {/* Educational nudge */}
      <div className="card card-pad mt-4" style={{ background: 'linear-gradient(140deg, #F8FAFC, #EEF2F7)', borderColor: '#FFD680' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 50, height: 50, borderRadius: 12, background: 'var(--gold)', color: '#3d2c08', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.spark size={22}/></div>
          <div style={{ flex: 1 }}>
            <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Subí a Socio Productivo antes del 04 de junio</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 4 }}>
              Te faltan <strong>660 AgroPoints</strong>. Si completás los 3 módulos educativos abiertos + leés el reporte de mayo, sumás 240 puntos. Con la liquidación de BYC-005 y reinversión responsable, completás el camino.
            </div>
          </div>
          <button className="btn btn-primary" onClick={() => goTab('missions')}>Empezar ahora</button>
        </div>
      </div>
    </div>
  );
}

// ============== MISSIONS ==============
function MissionsBoard() {
  const [cat, setCat] = useState('Todas');
  const categories = ['Todas', 'Inicio', 'Educativa', 'Seguimiento', 'Diversificación', 'Comunidad'];
  const filtered = CLUB.missions.filter(m => cat === 'Todas' || m.cat === cat);
  const grouped = categories.slice(1).map(c => ({
    name: c, items: filtered.filter(m => m.cat === c),
  })).filter(g => g.items.length > 0);
  const total = CLUB.missions.length;
  const done = CLUB.missions.filter(m => m.status === 'done').length;
  const totalPts = CLUB.missions.filter(m => m.status === 'done').reduce((s, m) => s + m.points, 0);

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 18 }}>
        <KPI label="Misiones completadas" value={`${done}/${total}`} sub={`${((done/total)*100).toFixed(0)}% completado`} icon={<Icon.check size={15}/>} valueColor="var(--green-800)" />
        <KPI label="AgroPoints ganados" value={totalPts.toLocaleString()} sub="con misiones" icon={<Icon.spark size={15}/>} />
        <KPI label="En progreso" value={CLUB.missions.filter(m => m.status === 'in_progress').length} icon={<Icon.play size={15}/>} />
        <KPI label="Recomendadas" value="4" sub="curadas por AgroAI" icon={<Icon.ai size={15}/>} valueColor="var(--gold)" />
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
        {categories.map(c => (
          <button key={c} className={`btn btn-sm ${cat === c ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>

      {grouped.map(g => (
        <div key={g.name} style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div className="display" style={{ fontSize: 14, fontWeight: 600 }}>{g.name}</div>
            <span className="badge badge-gray">{g.items.filter(m => m.status === 'done').length}/{g.items.length}</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
            {g.items.map(m => <MissionRow key={m.id} m={m} />)}
          </div>
        </div>
      ))}
    </div>
  );
}

function MissionRow({ m, compact }) {
  const statusInfo = {
    done: { color: 'var(--green-50)', text: 'var(--green-800)', label: 'Completada', icon: <Icon.check size={11}/> },
    in_progress: { color: '#FFF4D4', text: '#8a6a1a', label: 'En progreso', icon: <Icon.play size={10}/> },
    open: { color: 'var(--bg-muted)', text: 'var(--ink-3)', label: 'Pendiente', icon: <Icon.plus size={11}/> },
  };
  const s = statusInfo[m.status];
  return (
    <div className="card card-pad" style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: m.status === 'done' ? .75 : 1 }}>
      <div style={{ width: 38, height: 38, borderRadius: 10, background: s.color, color: s.text, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        {m.status === 'done' ? <Icon.check size={16}/> : m.status === 'in_progress' ? <Icon.play size={14}/> : <Icon.sparkle size={14}/>}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13.5, fontWeight: 600, textDecoration: m.status === 'done' ? 'line-through' : 'none' }}>{m.title}</span>
          <span className="badge badge-gray">{m.cat}</span>
        </div>
        {!compact && <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>{m.desc}</div>}
        <div style={{ display: 'flex', gap: 12, marginTop: 6, fontSize: 11, color: 'var(--ink-4)' }}>
          <span>⏱ {m.time}</span>
          <span><Icon.spark size={11}/> +{m.points} AgroPoints</span>
          {m.progress != null && <span>· {m.progress}%</span>}
        </div>
        {m.status === 'in_progress' && (
          <div className="progress-track" style={{ marginTop: 8 }}><div className="progress-fill gold" style={{ width: `${m.progress}%` }}/></div>
        )}
      </div>
      {m.status !== 'done' && (
        <button className={`btn btn-sm ${m.status === 'in_progress' ? 'btn-gold' : 'btn-primary'}`}>
          {m.status === 'in_progress' ? 'Continuar' : 'Empezar'} <Icon.arrowRight size={11}/>
        </button>
      )}
    </div>
  );
}

// ============== ACHIEVEMENTS ==============
function AchievementsGrid() {
  const unlocked = CLUB.achievements.filter(a => !a.locked);
  const locked = CLUB.achievements.filter(a => a.locked);
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 18 }}>
        <KPI label="Insignias obtenidas" value={`${unlocked.length}`} sub={`de ${CLUB.achievements.length} totales`} valueColor="var(--green-800)" icon={<Icon.sparkle size={15}/>} />
        <KPI label="Rareza premium" value={unlocked.filter(a => a.rarity === 'premium').length} icon={<Icon.shield size={15}/>} />
        <KPI label="Próximas a desbloquear" value={locked.length} icon={<Icon.plus size={15}/>} valueColor="var(--gold)" />
        <KPI label="Fundador" value="0/1" sub="Inversor Estratégico+" icon={<Icon.spark size={15}/>} />
      </div>

      <div className="display" style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Desbloqueadas · {unlocked.length}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {unlocked.map(a => <AchievementCard key={a.id} a={a} />)}
      </div>

      <div className="display" style={{ fontSize: 14, fontWeight: 600, marginTop: 30, marginBottom: 10 }}>Por desbloquear · {locked.length}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {locked.map(a => <AchievementCard key={a.id} a={a} />)}
      </div>
    </div>
  );
}

function rarityStyle(r) {
  return {
    'común':     { border: '#E2E8F0', bg: '#F8FAFC', label: 'Común',     ringColor: '#94A3B8' },
    'especial':  { border: '#CBDDF1', bg: '#E7EDF1', label: 'Especial',  ringColor: '#102A43' },
    'premium':   { border: '#FFD680', bg: '#FFF4D4', label: 'Premium',   ringColor: '#F5A524' },
    'fundador':  { border: '#5B9082', bg: 'linear-gradient(135deg, #C2DAD1, #f3eed3)', label: 'Fundador',  ringColor: '#00A878' },
  }[r] || { border: '#E2E8F0', bg: '#F8FAFC', label: 'Común', ringColor: '#94A3B8' };
}

function AchievementCard({ a }) {
  const r = rarityStyle(a.rarity);
  const II = Icon[a.icon] || Icon.sparkle;
  return (
    <div className="card" style={{ padding: 18, textAlign: 'center', opacity: a.locked ? .6 : 1, background: a.locked ? 'var(--bg-muted)' : '#fff' }}>
      <div style={{
        width: 64, height: 64, margin: '0 auto', borderRadius: 16,
        background: a.locked ? 'var(--bg-muted)' : r.bg,
        border: `2px solid ${r.ringColor}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: a.locked ? 'var(--ink-4)' : r.ringColor,
        filter: a.locked ? 'grayscale(1)' : 'none',
      }}>
        <II size={26} />
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, marginTop: 12 }}>{a.name}</div>
      <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 6, lineHeight: 1.5, minHeight: 48 }}>{a.desc}</div>
      <div style={{ marginTop: 10 }}>
        <span className="badge" style={{ background: r.bg, color: r.ringColor, border: `1px solid ${r.border}`, textTransform: 'capitalize' }}>{r.label}</span>
      </div>
      <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)', marginTop: 8 }}>
        {a.locked ? (a.progress ? `Progreso ${a.progress}` : 'Bloqueada') : `Obtenida ${a.got}`}
      </div>
    </div>
  );
}

function AchievementMini({ a }) {
  const r = rarityStyle(a.rarity);
  const II = Icon[a.icon] || Icon.sparkle;
  return (
    <div style={{ textAlign: 'center', padding: 8 }}>
      <div style={{
        width: 44, height: 44, margin: '0 auto', borderRadius: 12,
        background: r.bg, border: `1.5px solid ${r.ringColor}`,
        color: r.ringColor,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <II size={18} />
      </div>
      <div style={{ fontSize: 10, fontWeight: 500, marginTop: 6, lineHeight: 1.3 }}>{a.name}</div>
    </div>
  );
}

// ============== BENEFITS ==============
function BenefitsCatalog() {
  const [cat, setCat] = useState('Todos');
  const cats = ['Todos', 'Acceso', 'Económico', 'Experiencial', 'Educativo'];
  const filtered = CLUB.benefits.filter(b => cat === 'Todos' || b.cat === cat);

  return (
    <div>
      <div style={{ padding: 18, background: 'linear-gradient(140deg, #F8FAFC, #EEF2F7)', borderRadius: 14, border: '1px solid var(--line)', marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 50, height: 50, borderRadius: 14, background: 'var(--gold)', color: '#3d2c08', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.shield size={20}/></div>
          <div style={{ flex: 1 }}>
            <div className="display" style={{ fontSize: 16, fontWeight: 600 }}>Beneficios reales del Club</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 4, lineHeight: 1.5 }}>
              Recompensamos comportamiento responsable: educación, seguimiento, diversificación y permanencia. Cada beneficio es transparente, auditable y se desbloquea por nivel o misión completada.
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
        {cats.map(c => (
          <button key={c} className={`btn btn-sm ${cat === c ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {filtered.map((b, i) => <BenefitCard key={i} b={b} />)}
      </div>
    </div>
  );
}

function BenefitCard({ b }) {
  const II = Icon[b.icon] || Icon.shield;
  const stateColor = {
    'Disponible': 'badge-green',
    'Próximo nivel': 'badge-gold',
    'Requiere reinversión': 'badge-blue',
  }[b.state] || 'badge-gray';
  const isAvailable = b.state === 'Disponible';

  return (
    <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 12, position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: isAvailable ? 'var(--green-50)' : 'var(--bg-sand)', color: isAvailable ? 'var(--green-800)' : 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <II size={17} />
        </div>
        <span className={`badge ${stateColor}`}>{b.state}</span>
      </div>
      <div>
        <span className="badge badge-gray" style={{ marginBottom: 6 }}>{b.cat}</span>
        <div style={{ fontSize: 14, fontWeight: 600, marginTop: 6 }}>{b.title}</div>
        <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4, lineHeight: 1.5 }}>{b.desc}</div>
      </div>
      <button className={`btn btn-sm ${isAvailable ? 'btn-primary' : 'btn-secondary'}`} style={{ alignSelf: 'flex-start' }}>
        {isAvailable ? 'Canjear ahora' : 'Ver requisitos'} <Icon.arrowRight size={11}/>
      </button>
    </div>
  );
}

// ============== CYCLE PROGRESS ==============
function CycleProgressView() {
  const c = CLUB.cycle;
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 18 }}>
        <KPI label="Avance del ciclo" value={`${c.overallPct}%`} sub="Etapa 6 de 12" valueColor="var(--green-800)" icon={<Icon.spark size={15}/>} />
        <KPI label="Días restantes" value={`${c.daysLeft} d`} sub="ETA: 20 sep 2026" icon={<Icon.check size={15}/>} />
        <KPI label="ADG promedio" value={`${c.adg} kg/d`} sub="Objetivo 1,50" valueColor="var(--green-800)" icon={<Icon.cow size={15}/>} />
        <KPI label="Rentabilidad parcial" value={`+${c.yieldPartial}%`} sub="Proyección actualizada" valueColor="var(--green-800)" icon={<Icon.trend size={15}/>} />
      </div>

      <div className="card card-pad-lg">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
          <div>
            <div className="display" style={{ fontSize: 16, fontWeight: 600 }}>{c.title}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>Tu inversión está en la etapa <strong>6 de 12 · Engorde activo</strong></div>
          </div>
          <button className="btn btn-secondary btn-sm"><Icon.eye size={12}/> Ver pasaporte digital</button>
        </div>
        <CycleProgressBar pct={c.overallPct} />
      </div>

      <div className="card mt-4" style={{ overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--line)' }}>
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Etapas del ciclo productivo</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>Cada etapa con evidencia, métrica y explicación</div>
        </div>
        <div style={{ padding: 24, position: 'relative' }}>
          <div style={{ position: 'absolute', left: 49, top: 30, bottom: 30, width: 2, background: 'var(--line)' }} />
          {c.stages.map((s, i) => {
            const isDone = s.status === 'done';
            const isCurrent = s.status === 'current';
            return (
              <div key={i} style={{ display: 'flex', gap: 18, paddingBottom: 18, position: 'relative' }}>
                <div style={{ width: 50, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 999,
                    background: isDone ? 'var(--green-700)' : isCurrent ? 'var(--gold)' : '#fff',
                    border: isCurrent ? 'none' : isDone ? 'none' : '1.5px solid var(--line)',
                    color: isDone ? '#fff' : isCurrent ? '#3d2c08' : 'var(--ink-3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: 13,
                    boxShadow: isCurrent ? '0 0 0 4px rgba(245,165,36,.20)' : 'none',
                    position: 'relative', zIndex: 1,
                  }}>
                    {isDone ? <Icon.check size={16}/> : s.n}
                  </div>
                </div>
                <div style={{ flex: 1, padding: '6px 0', minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>{s.label}</div>
                    {isDone && <span className="badge badge-green"><Icon.check size={10}/> Completada</span>}
                    {isCurrent && <span className="badge badge-gold"><span className="dot"/> En curso</span>}
                    {s.status === 'pending' && <span className="badge badge-gray">Próxima</span>}
                    <span className="mono" style={{ fontSize: 11, color: 'var(--ink-4)' }}>{s.when}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 4 }}>{s.explain}</div>
                  <div style={{ display: 'flex', gap: 16, marginTop: 8, fontSize: 11.5, color: 'var(--ink-3)', flexWrap: 'wrap' }}>
                    <span>📊 <strong style={{ color: 'var(--ink-2)' }}>{s.metric}</strong></span>
                    <span>📎 {s.evidence}</span>
                  </div>
                  {(isDone || isCurrent) && s.pct > 0 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
                      <div className="progress-track" style={{ flex: 1, maxWidth: 240 }}>
                        <div className="progress-fill" style={{ width: `${s.pct}%`, background: isDone ? 'var(--green-700)' : 'var(--gold)' }} />
                      </div>
                      <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{s.pct}%</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function CycleProgressBar({ pct }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--ink-3)', marginBottom: 6 }}>
        <span>Inicio</span><span>Fondeo</span><span>Engorde</span><span>Terminación</span><span>Liquidación</span>
      </div>
      <div style={{ height: 10, borderRadius: 999, background: 'var(--bg-muted)', overflow: 'hidden', position: 'relative' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, var(--green-800), var(--gold))', borderRadius: 999, transition: 'width .4s' }} />
        <div style={{ position: 'absolute', left: `${pct}%`, top: '50%', width: 14, height: 14, borderRadius: 999, background: '#fff', border: '2px solid var(--gold)', transform: 'translate(-50%, -50%)' }} />
      </div>
      <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)', textAlign: 'right', marginTop: 4 }}>{pct}% completado</div>
    </div>
  );
}

// ============== ROADMAP ==============
function RoadmapView() {
  return (
    <div>
      <div style={{ marginBottom: 18 }}>
        <div className="display" style={{ fontSize: 18, fontWeight: 600 }}>Mi Ruta AgroFinanciera</div>
        <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 4 }}>10 hitos que marcan tu evolución como inversor responsable. Cada uno desbloquea beneficios concretos.</div>
      </div>
      <div className="card" style={{ padding: 32, overflowX: 'auto' }}>
        <div style={{ display: 'flex', gap: 0, minWidth: 1200, alignItems: 'flex-start' }}>
          {CLUB.roadmap.map((r, i) => {
            const isDone = r.status === 'done';
            const isCurrent = r.status === 'current';
            const II = Icon[r.icon] || Icon.sparkle;
            return (
              <React.Fragment key={i}>
                <div style={{ flex: 1, minWidth: 140, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: 16,
                    background: isDone ? 'var(--green-700)' : isCurrent ? 'var(--gold)' : '#fff',
                    border: !isDone && !isCurrent ? '1.5px solid var(--line)' : 'none',
                    color: isDone ? '#F5A524' : isCurrent ? '#3d2c08' : 'var(--ink-4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: isCurrent ? '0 0 0 6px rgba(245,165,36,.18), 0 6px 18px rgba(0,0,0,.08)' : 'none',
                  }}>
                    <II size={22} />
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 10, fontWeight: 500 }}>Hito {i+1}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4, textAlign: 'center', lineHeight: 1.3 }}>{r.step}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 6, textAlign: 'center', lineHeight: 1.4, minHeight: 32 }}>{r.detail}</div>
                  <div style={{ marginTop: 8, padding: '6px 10px', background: isDone ? 'var(--green-50)' : isCurrent ? '#FFF4D4' : 'var(--bg-sand)', borderRadius: 8, fontSize: 10.5, fontWeight: 500, color: isDone ? 'var(--green-800)' : isCurrent ? '#8a6a1a' : 'var(--ink-3)', textAlign: 'center', lineHeight: 1.4 }}>
                    {r.reward}
                  </div>
                  {isCurrent && <div style={{ position: 'absolute', top: -8, padding: '2px 8px', background: 'var(--gold)', color: '#3d2c08', borderRadius: 999, fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em' }}>Estás aquí</div>}
                </div>
                {i < CLUB.roadmap.length - 1 && (
                  <div style={{ marginTop: 28, flex: 0, width: 30, display: 'flex', alignItems: 'center' }}>
                    <div style={{ height: 2, width: 30, background: isDone ? 'var(--green-700)' : 'var(--line)', position: 'relative', top: -4 }} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <div className="card card-pad mt-4" style={{ background: 'var(--petrol)', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(56,189,248,.18)', color: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.ai size={18}/></div>
          <div style={{ flex: 1 }}>
            <div className="display" style={{ fontSize: 15, fontWeight: 600, color: '#fff' }}>Tu próximo paso · AgroAI Coach</div>
            <div style={{ fontSize: 13, color: '#cfd8de', marginTop: 6, lineHeight: 1.6 }}>
              Estás en <strong>Diversificación</strong>. Tu próxima liquidación es el 4 de junio (BYC-005 · USD 4.090). Te recomiendo simular reinversión en BYC-002 o BYC-006 antes de decidir. Si lo hacés, desbloqueás la insignia <strong>Reinversor Inteligente</strong> y subís a <strong>Socio Productivo</strong>.
            </div>
          </div>
          <button className="btn btn-gold btn-sm">Simular reinversión</button>
        </div>
      </div>
    </div>
  );
}

// ============== COMMUNITY ==============
function CommunityFeed() {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14, marginBottom: 18 }}>
        <div className="card card-pad-lg" style={{ background: 'linear-gradient(140deg, #071A2D, #00845C)', color: '#fff', border: 'none' }}>
          <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.14em', color: '#38BDF8' }}>Próximo evento destacado</div>
          <div className="display" style={{ fontSize: 26, fontWeight: 600, marginTop: 10, letterSpacing: '-0.02em' }}>Webinar: Cómo se calcula la rentabilidad en feedlot</div>
          <div style={{ fontSize: 13.5, color: '#cfd8de', marginTop: 8, lineHeight: 1.6 }}>
            Sesión técnica con Mauro Quiroga (operador feedlot Córdoba Norte) y AgroAI. Vas a entender cómo se forma el margen, qué riesgos lo afectan y cómo leés los reportes mensuales.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 18, fontSize: 12, color: '#7CDDB6' }}>
            <span><Icon.play size={12}/> Miércoles 04 jun · 18:00 hs</span>
            <span>👥 84 inscriptos</span>
            <span><Icon.spark size={12}/> +150 AgroPoints</span>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
            <button className="btn btn-gold btn-sm">Confirmar asistencia</button>
            <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,.08)', color: '#fff' }}>Agregar a mi agenda</button>
          </div>
        </div>

        <div className="card card-pad">
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Tu participación</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 14 }}>Sumado a tu reputación de inversor</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <CommStat label="Webinars asistidos" value="3" />
            <CommStat label="Encuestas respondidas" value="5" />
            <CommStat label="Consultas a AgroAI" value="24" />
            <CommStat label="Inversores referidos" value="0" sub="Sumá 200 puntos por referido validado" />
          </div>
        </div>
      </div>

      <div className="display" style={{ fontSize: 15, fontWeight: 600, marginBottom: 10 }}>Calendario y contenido</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {CLUB.community.map((e, i) => {
          const II = Icon[e.icon] || Icon.users;
          return (
            <div key={i} className="card card-pad">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="badge badge-gold">{e.tag}</span>
                <span className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)' }}>+{e.points} pts</span>
              </div>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--bg-sand)', color: 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 14 }}><II size={16}/></div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 10 }}>{e.title}</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 6 }}>📅 {e.when}</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-4)', marginTop: 2 }}>{e.speaker}</div>
              <button className="btn btn-secondary btn-sm" style={{ marginTop: 12, width: '100%' }}>Participar <Icon.arrowRight size={11}/></button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CommStat({ label, value, sub }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', background: 'var(--bg-sand)', borderRadius: 8 }}>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 500 }}>{label}</div>
        {sub && <div style={{ fontSize: 10.5, color: 'var(--ink-4)', marginTop: 2 }}>{sub}</div>}
      </div>
      <div className="mono" style={{ fontSize: 18, fontWeight: 600 }}>{value}</div>
    </div>
  );
}

// ============== RESPONSIBLE INVESTMENT CHECKLIST (for wizard) ==============
function ResponsibleChecklist({ checks, setChecks }) {
  const items = [
    { id: 'plazo', label: 'Entiendo el plazo estimado del ciclo (~ 6 meses).' },
    { id: 'noGuarantee', label: 'Entiendo que la rentabilidad proyectada no está garantizada.' },
    { id: 'cons', label: 'Revisé el escenario conservador en el simulador.' },
    { id: 'risks', label: 'Leí los principales riesgos (sanitarios, comerciales, regulatorios).' },
    { id: 'docs', label: 'Leí la documentación disponible (whitepaper, contrato).' },
    { id: 'profile', label: 'Confirmo que esta inversión se adapta a mi perfil de riesgo.' },
  ];
  return (
    <div>
      <div className="display" style={{ fontSize: 14, fontWeight: 600 }}>Checklist de inversión responsable</div>
      <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 4 }}>Antes de invertir, confirmá que entendiste los puntos clave. Esto te suma +60 AgroPoints.</div>
      <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map(it => (
          <label key={it.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: 12, border: '1px solid var(--line)', borderRadius: 10, cursor: 'pointer', background: checks[it.id] ? 'var(--green-50)' : '#fff' }}>
            <input type="checkbox" checked={!!checks[it.id]} onChange={e => setChecks({ ...checks, [it.id]: e.target.checked })} style={{ marginTop: 3 }} />
            <span style={{ fontSize: 13, lineHeight: 1.5 }}>{it.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, {
  ClubHub, LevelChip, LevelBadge, ResponsibleChecklist, CLUB,
  CycleProgressBar, MissionRow, AchievementCard, BenefitCard,
});
