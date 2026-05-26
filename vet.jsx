// Veterinario role — sanitary command center.
// Provides dashboard, animal sheet, controls, treatments, vaccination,
// meds stock, isolation, mortality, welfare, biosecurity, AI agent, reports.

// ============== DATA ==============
const VET = {
  kpis: {
    animals: 1250, healthy: 1175, observation: 34, treatment: 14,
    isolated: 3, recovered: 22, critical: 2,
    openCases: 24, activeTx: 14,
    vacApplied: 412, vacPending: 38, vacCoverage: 96,
    morbidity: 2.1, mortality: 0.7, recovery: 92.4,
    sanitaryIdx: 91, welfareIdx: 88,
    lotesAtRisk: 1, corralesAlert: 2,
    avgRecovery: 4.2,
    sanitaryCost: 18450,
    medsLow: 4, medsExpiring: 2,
  },
  animals: [
    { id: 'AR-CBA-000184', carav: '0184', lote: 'BYC-001', corral: 'C-08', breed: 'Angus', age: '14m', weight: 348, status: 'Observación', diag: 'Tos seca leve · 3 días', tx: '—', last: '24/05', next: '27/05', risk: 'Medio', vet: 'Dr. Aguirre' },
    { id: 'AR-CBA-000219', carav: '0219', lote: 'BYC-001', corral: 'C-08', breed: 'Angus', age: '13m', weight: 332, status: 'Tratamiento', diag: 'Complejo respiratorio bovino', tx: 'Florfenicol · día 2/5', last: '25/05', next: '26/05', risk: 'Alto', vet: 'Dr. Aguirre' },
    { id: 'AR-SF-000388', carav: '0388', lote: 'BYC-003', corral: 'C-12', breed: 'Brangus', age: '15m', weight: 392, status: 'Observación', diag: 'Baja ganancia de peso', tx: '—', last: '24/05', next: '28/05', risk: 'Bajo', vet: 'Dra. Méndez' },
    { id: 'AR-BA-000572', carav: '0572', lote: 'BYC-005', corral: 'Aisl-1', breed: 'Hereford', age: '14m', weight: 421, status: 'Aislado', diag: 'Cojera traumática', tx: 'Antiinflamatorio + reposo · día 3/7', last: '25/05', next: '26/05', risk: 'Medio', vet: 'Dr. Aguirre' },
    { id: 'AR-CBA-000195', carav: '0195', lote: 'BYC-001', corral: 'C-04', breed: 'Angus', age: '14m', weight: 340, status: 'Sano', diag: '—', tx: '—', last: '22/05', next: '12/06', risk: 'Bajo', vet: 'Dr. Aguirre' },
    { id: 'AR-CBA-000204', carav: '0204', lote: 'BYC-001', corral: 'C-08', breed: 'Angus', age: '14m', weight: 318, status: 'Crítico', diag: 'CRB severo + deshidratación', tx: 'Florfenicol IM + suero · día 1/6', last: '26/05', next: '26/05', risk: 'Crítico', vet: 'Dr. Aguirre' },
    { id: 'AR-SF-000401', carav: '0401', lote: 'BYC-003', corral: 'C-12', breed: 'Brangus', age: '15m', weight: 388, status: 'Recuperado', diag: 'Cojera leve · cerrado', tx: 'Completado', last: '22/05', next: '20/06', risk: 'Bajo', vet: 'Dra. Méndez' },
    { id: 'AR-BA-000585', carav: '0585', lote: 'BYC-005', corral: 'Aisl-1', breed: 'Hereford', age: '14m', weight: 432, status: 'Aislado', diag: 'Sospecha respiratoria', tx: 'Observación 48h', last: '25/05', next: '27/05', risk: 'Medio', vet: 'Dra. Méndez' },
    { id: 'AR-CBA-000222', carav: '0222', lote: 'BYC-001', corral: 'C-04', breed: 'Angus', age: '14m', weight: 352, status: 'Sano', diag: '—', tx: '—', last: '22/05', next: '12/06', risk: 'Bajo', vet: 'Dr. Aguirre' },
    { id: 'AR-SF-000412', carav: '0412', lote: 'BYC-003', corral: 'C-14', breed: 'Brangus', age: '15m', weight: 395, status: 'Sano', diag: '—', tx: '—', last: '22/05', next: '12/06', risk: 'Bajo', vet: 'Dra. Méndez' },
  ],
  treatments: [
    { id: 'TX-241', animal: 'AR-CBA-000219', diag: 'CRB', med: 'Florfenicol 30%', dose: '40 mg/kg', via: 'IM', freq: 'c/48h', start: '24/05', end: '28/05', day: '2/5', state: 'Activo', carencia: '37 días', responsable: 'Dr. Aguirre', faenaApta: '04/07' },
    { id: 'TX-238', animal: 'AR-CBA-000204', diag: 'CRB severo', med: 'Florfenicol 30% + Meloxicam', dose: '40 mg/kg + 0,5 mg/kg', via: 'IM', freq: 'única + c/24h', start: '26/05', end: '01/06', day: '1/6', state: 'Crítico', carencia: '37 días', responsable: 'Dr. Aguirre', faenaApta: '08/07' },
    { id: 'TX-235', animal: 'AR-BA-000572', diag: 'Cojera traumática', med: 'Meloxicam', dose: '0,5 mg/kg', via: 'SC', freq: 'c/24h', start: '23/05', end: '30/05', day: '3/7', state: 'Activo', carencia: '15 días', responsable: 'Dr. Aguirre', faenaApta: '14/06' },
    { id: 'TX-230', animal: 'Corral C-04 (64 cab)', diag: 'Antiparasitario rutinario', med: 'Ivermectina 1%', dose: '0,2 mg/kg', via: 'SC', freq: 'única', start: '20/05', end: '20/05', day: 'completado', state: 'Completado', carencia: '35 días', responsable: 'Dr. Aguirre', faenaApta: '24/06' },
    { id: 'TX-228', animal: 'AR-SF-000401', diag: 'Cojera leve', med: 'Meloxicam', dose: '0,5 mg/kg', via: 'SC', freq: 'c/24h', start: '18/05', end: '22/05', day: 'completado', state: 'Completado', carencia: '15 días', responsable: 'Dra. Méndez', faenaApta: '06/06' },
  ],
  vaccines: [
    { name: 'Clostridial 9 vías', lote: 'BYC-001', applied: 320, due: 0, coverage: 100, next: '14/08', lab: 'Biogénesis' },
    { name: 'IBR/BVD', lote: 'BYC-001', applied: 320, due: 0, coverage: 100, next: '14/08', lab: 'Biogénesis' },
    { name: 'Clostridial 9 vías', lote: 'BYC-002', applied: 0, due: 280, coverage: 0, next: '04/06', lab: 'Biogénesis' },
    { name: 'IBR/BVD', lote: 'BYC-003', applied: 380, due: 30, coverage: 92.7, next: '03/06', lab: 'Biogénesis' },
    { name: 'Carbunclo', lote: 'BYC-003', applied: 410, due: 0, coverage: 100, next: '20/07', lab: 'Biogénesis' },
    { name: 'Clostridial 9 vías', lote: 'BYC-005', applied: 180, due: 0, coverage: 100, next: 'completado', lab: 'Biogénesis' },
  ],
  meds: [
    { name: 'Florfenicol 30%', principle: 'Florfenicol', stock: 18, min: 24, expire: '2027-03', cost: 42, status: 'Stock bajo', carencia: '37d' },
    { name: 'Meloxicam 2%', principle: 'Meloxicam', stock: 32, min: 20, expire: '2026-09', cost: 28, status: 'OK', carencia: '15d' },
    { name: 'Ivermectina 1%', principle: 'Ivermectina', stock: 8, min: 15, expire: '2026-08', cost: 36, status: 'Crítico', carencia: '35d' },
    { name: 'Oxitetraciclina LA', principle: 'Oxitetraciclina', stock: 22, min: 18, expire: '2026-06', cost: 38, status: 'Próx. vencer', carencia: '28d' },
    { name: 'Vacuna Clostridial 9v', principle: 'Toxoides clostridiales', stock: 280, min: 200, expire: '2027-01', cost: 1.2, status: 'OK', carencia: '0d' },
    { name: 'Vacuna IBR/BVD', principle: 'Virus inactivado', stock: 150, min: 200, expire: '2026-10', cost: 2.4, status: 'Stock bajo', carencia: '0d' },
    { name: 'Suero fisiológico 500ml', principle: 'NaCl 0,9%', stock: 14, min: 12, expire: '2028-01', cost: 8, status: 'OK', carencia: '0d' },
    { name: 'Vacuna Carbunclo', principle: 'B. anthracis cepa Sterne', stock: 60, min: 100, expire: '2026-12', cost: 1.6, status: 'Stock bajo', carencia: '0d' },
  ],
  alerts: [
    { sev: 'Crítica', icon: 'alert', t: 'Animal en estado crítico · AR-CBA-000204', d: 'CRB severo + deshidratación. Tratamiento intensivo iniciado. Monitoreo c/4h.', when: 'Hace 1 h' },
    { sev: 'Crítica', icon: 'flame', t: 'Sospecha de brote respiratorio · Corral C-08', d: '3 casos de CRB en 72h en mismo corral. Activar protocolo de bioseguridad.', when: 'Hace 3 h' },
    { sev: 'Alta', icon: 'pill', t: 'Stock crítico Ivermectina', d: '8 unidades · mínimo 15. Reposición urgente.', when: 'Hace 6 h' },
    { sev: 'Alta', icon: 'syringe', t: '30 animales sin segunda dosis IBR/BVD · BYC-003', d: 'Vence el 03/06. Cobertura cae a 92,7%.', when: 'Hoy 09:14' },
    { sev: 'Media', icon: 'doc', t: 'Carencia activa · 5 animales no aptos para faena', d: 'Período de retiro hasta 04/07 y 08/07 según tratamientos.', when: 'Ayer' },
    { sev: 'Media', icon: 'spark', t: 'Caída de consumo TMR · Corral C-12', d: 'Consumo −18% en 48h. Posible factor sanitario asociado.', when: 'Ayer' },
    { sev: 'Baja', icon: 'pill', t: 'Oxitetraciclina próxima a vencer', d: 'Vence en junio 2026. Priorizar uso.', when: '24/05' },
  ],
  welfareChecklist: [
    { l: 'Acceso a agua limpia · 24/7', score: 96, status: 'ok' },
    { l: 'Acceso a alimento balanceado', score: 98, status: 'ok' },
    { l: 'Espacio por animal (m²/cab)', score: 92, status: 'ok' },
    { l: 'Sombra/refugio adecuado', score: 84, status: 'warn' },
    { l: 'Condición corporal promedio', score: 91, status: 'ok' },
    { l: 'Lesiones visibles · prevalencia', score: 88, status: 'ok' },
    { l: 'Cojeras observadas', score: 86, status: 'warn' },
    { l: 'Comportamiento anormal', score: 95, status: 'ok' },
    { l: 'Estrés térmico (corrales)', score: 79, status: 'warn' },
    { l: 'Limpieza de corrales', score: 89, status: 'ok' },
    { l: 'Densidad de carga', score: 93, status: 'ok' },
    { l: 'Estado de bebederos', score: 87, status: 'ok' },
    { l: 'Estado de comederos', score: 91, status: 'ok' },
  ],
  biosecurity: [
    { l: 'Ingreso controlado de personas', state: 'OK', detail: 'Registro digital activo · 12 ingresos esta semana' },
    { l: 'Desinfección de vehículos', state: 'OK', detail: 'Rodoluvio operativo · última recarga 24/05' },
    { l: 'Registro de visitantes', state: 'OK', detail: '0 visitantes externos en últimos 30 días' },
    { l: 'Uso obligatorio de indumentaria', state: 'OK', detail: 'EPP completo · auditoría 22/05' },
    { l: 'Separación de animales enfermos', state: 'Atención', detail: 'Corral aislamiento al 60% de capacidad' },
    { l: 'Limpieza de corrales', state: 'OK', detail: 'Plan semanal cumplido · próxima 31/05' },
    { l: 'Manejo de cadáveres', state: 'OK', detail: 'Protocolo SENASA · 0 incidentes' },
    { l: 'Control de roedores e insectos', state: 'Atención', detail: 'Trampas activas · revisar zona depósito' },
    { l: 'Stock de insumos críticos', state: 'Crítico', detail: 'Ivermectina y Florfenicol bajo mínimo' },
    { l: 'Capacitación del personal', state: 'OK', detail: 'Última: bienestar animal · 12/05' },
  ],
  diagDistribution: [
    { l: 'Complejo respiratorio bovino', n: 9, color: '#EF4444' },
    { l: 'Bajo consumo', n: 6, color: '#F5A524' },
    { l: 'Cojera traumática', n: 4, color: '#7C3AED' },
    { l: 'Parasitosis', n: 3, color: '#00C896' },
    { l: 'Adaptación / estrés', n: 2, color: '#38BDF8' },
  ],
  weeklyCases: [
    { x: 'S-8', sano: 1182, obs: 28, tx: 11 }, { x: 'S-7', sano: 1180, obs: 31, tx: 12 },
    { x: 'S-6', sano: 1178, obs: 33, tx: 13 }, { x: 'S-5', sano: 1180, obs: 30, tx: 11 },
    { x: 'S-4', sano: 1183, obs: 28, tx: 10 }, { x: 'S-3', sano: 1179, obs: 32, tx: 12 },
    { x: 'S-2', sano: 1176, obs: 34, tx: 13 }, { x: 'S-1', sano: 1175, obs: 34, tx: 14 },
  ],
};

const VET_NAV = [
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
];

// ============== DASHBOARD ==============
function VetDashboard({ goView }) {
  const k = VET.kpis;
  return (
    <div>
      <SectionHeader
        eyebrow="Centro Sanitario · Live"
        title="Salud y bienestar bajo control"
        sub={`${k.animals.toLocaleString()} animales monitoreados · ${k.observation} en observación · ${k.treatment} en tratamiento · ${k.critical} críticos`}
        actions={
          <>
            <button className="btn btn-secondary"><Icon.download size={14}/> Reporte sanitario</button>
            <button className="btn btn-secondary" onClick={() => goView('vet-controls')}><Icon.plus size={14}/> Nuevo control</button>
            <button className="btn btn-primary" onClick={() => goView('vet-treatments')}><Icon.pill size={14}/> Iniciar tratamiento</button>
          </>
        }
      />

      {/* Critical alert banner */}
      <div style={{ marginBottom: 18, padding: '14px 18px', background: 'linear-gradient(90deg, rgba(239,68,68,.10), rgba(239,68,68,.02))', border: '1px solid #F4C5C5', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 36, height: 36, borderRadius: 8, background: '#EF4444', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.alert size={18}/></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>Sospecha de brote respiratorio · Corral C-08</div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>3 casos de CRB en 72h. Activar protocolo de bioseguridad y aislamiento preventivo. AR-CBA-000204 en estado crítico.</div>
        </div>
        <button className="btn btn-sm" style={{ background: '#EF4444', color: '#fff' }} onClick={() => goView('vet-alerts')}>Ver protocolo <Icon.arrowRight size={11}/></button>
      </div>

      {/* Top KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        <VetKPI label="Índice sanitario" value={`${k.sanitaryIdx}/100`} delta={2.1} color="var(--green-700)" icon="shield" />
        <VetKPI label="Bienestar animal" value={`${k.welfareIdx}/100`} delta={-1.2} color="var(--gold)" icon="check" />
        <VetKPI label="Mortalidad acumulada" value={`${k.mortality}%`} sub="<1% objetivo" color="var(--green-700)" icon="alert" />
        <VetKPI label="Cobertura vacunal" value={`${k.vacCoverage}%`} delta={1.4} sub={`${k.vacApplied} aplicadas · ${k.vacPending} pendientes`} color="var(--cyan-2)" icon="spark" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 12 }}>
        <VetKPI label="Animales sanos" value={k.healthy.toLocaleString()} sub={`${((k.healthy/k.animals)*100).toFixed(1)}% del total`} color="var(--green-700)" icon="cow" />
        <VetKPI label="En observación" value={k.observation} sub="34 casos abiertos" color="var(--gold)" icon="eye" />
        <VetKPI label="En tratamiento" value={k.treatment} sub={`${k.activeTx} tratamientos activos`} color="var(--cyan-2)" icon="pill" />
        <VetKPI label="Aislamiento" value={k.isolated} sub="2 sospecha · 1 trauma" color="var(--violet)" icon="shield" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginTop: 12 }}>
        <VetKPI label="Casos críticos" value={k.critical} color="var(--red)" icon="alert" />
        <VetKPI label="Morbilidad" value={`${k.morbidity}%`} sub="Promedio del mes" />
        <VetKPI label="Recuperación" value={`${k.recovery}%`} color="var(--green-700)" />
        <VetKPI label="Tiempo prom. recup." value={`${k.avgRecovery} días`} />
        <VetKPI label="Costo sanitario (mes)" value={fmt.usd(k.sanitaryCost)} sub="USD · 14 tratamientos" />
      </div>

      {/* Executive summary + charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14, marginTop: 18 }}>
        <div className="card card-pad-lg">
          <div className="display" style={{ fontSize: 16, fontWeight: 600 }}>Evolución sanitaria · 8 semanas</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 14 }}>Animales por estado sanitario</div>
          <MultiLine data={VET.weeklyCases} height={240} labelKey="x" lines={[
            { key: 'sano', color: '#00A878' },
            { key: 'obs', color: '#F5A524' },
            { key: 'tx', color: '#EF4444' },
          ]} />
          <div style={{ display: 'flex', gap: 16, marginTop: 10, fontSize: 11.5, color: 'var(--ink-3)' }}>
            <span><span style={{ display: 'inline-block', width: 10, height: 2, background: '#00A878', verticalAlign: 'middle', marginRight: 6 }}/>Sanos (eje superior)</span>
            <span><span style={{ display: 'inline-block', width: 10, height: 2, background: '#F5A524', verticalAlign: 'middle', marginRight: 6 }}/>Observación</span>
            <span><span style={{ display: 'inline-block', width: 10, height: 2, background: '#EF4444', verticalAlign: 'middle', marginRight: 6 }}/>Tratamiento</span>
          </div>
        </div>

        <div className="card card-pad-lg">
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Casos por diagnóstico</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 18 }}>Últimos 30 días · {VET.diagDistribution.reduce((s,d)=>s+d.n,0)} casos</div>
          {VET.diagDistribution.map(d => (
            <div key={d.l} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 6 }}>
                <span><span style={{ display: 'inline-block', width: 8, height: 8, background: d.color, borderRadius: 2, marginRight: 8 }}/>{d.l}</span>
                <span className="mono" style={{ fontWeight: 700 }}>{d.n}</span>
              </div>
              <div className="progress-track"><div className="progress-fill" style={{ width: `${d.n/9*100}%`, background: d.color }}/></div>
            </div>
          ))}
        </div>
      </div>

      {/* AgroAI Vet panel + Today's priority */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 14 }}>
        <div className="card card-pad-lg" style={{ background: 'linear-gradient(140deg, #071A2D, #00845C)', color: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 11, background: 'rgba(56,189,248,.18)', color: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.ai size={20}/></div>
            <div style={{ flex: 1 }}>
              <div className="display" style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>AgroAI Vet · Recomendación del día</div>
              <div style={{ fontSize: 13, color: '#CFE2F1', marginTop: 8, lineHeight: 1.6 }}>
                Detecté un patrón respiratorio creciente en Corral C-08 (3 casos en 72h). Recomendación: <strong style={{ color: '#fff' }}>aislamiento preventivo de animales sintomáticos</strong>, profilaxis grupal con florfenicol al resto del corral, y revisión del sistema de ventilación.
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
                <button className="btn btn-gold btn-sm">Aplicar protocolo</button>
                <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,.08)', color: '#fff', border: '1px solid rgba(255,255,255,.18)' }} onClick={() => goView('vet-ai')}>Conversar con AI</button>
              </div>
            </div>
          </div>
        </div>

        <div className="card card-pad-lg">
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Recorrida sugerida · {new Date().toLocaleDateString('es-AR', { day: '2-digit', month: 'short' })}</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 14 }}>Priorizada por gravedad e impacto productivo</div>
          {[
            { t: '08:30', l: 'Corral C-08 · 3 animales CRB · prioridad crítica', sev: 'crit' },
            { t: '09:30', l: 'Aisl-1 · cojera traumática (AR-BA-000572) + sospecha', sev: 'high' },
            { t: '11:00', l: 'Corral C-12 · baja ganancia de peso (AR-SF-000388)', sev: 'mid' },
            { t: '14:00', l: 'BYC-002 · vacunación primera dosis (280 cabezas)', sev: 'mid' },
            { t: '16:00', l: 'BYC-003 · refuerzo IBR/BVD (30 animales pendientes)', sev: 'low' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < 4 ? '1px solid var(--line-soft)' : 'none' }}>
              <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-3)', minWidth: 48, fontWeight: 600 }}>{s.t}</div>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: s.sev === 'crit' ? '#EF4444' : s.sev === 'high' ? '#F5A524' : s.sev === 'mid' ? '#38BDF8' : '#94A3B8' }} />
              <div style={{ fontSize: 12.5, flex: 1 }}>{s.l}</div>
              <button className="btn btn-ghost btn-sm"><Icon.arrowRight size={11}/></button>
            </div>
          ))}
        </div>
      </div>

      {/* Animals priority table */}
      <div className="card mt-4" style={{ overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Animales con prioridad clínica</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>Casos abiertos · crítico, alto y medio riesgo</div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => goView('vet-animals')}>Ver todos <Icon.arrowRight size={11}/></button>
        </div>
        <table className="tbl">
          <thead><tr><th>ID</th><th>Lote</th><th>Corral</th><th>Estado</th><th>Diagnóstico</th><th>Tratamiento</th><th>Próx. control</th><th>Riesgo</th></tr></thead>
          <tbody>
            {VET.animals.filter(a => a.status !== 'Sano' && a.status !== 'Recuperado').map(a => (
              <tr key={a.id} className="row-hover">
                <td className="mono" style={{ fontSize: 11.5 }}>{a.id}</td>
                <td><span className="mono">{a.lote}</span></td>
                <td className="mono">{a.corral}</td>
                <td><AnimalStatusBadge status={a.status} /></td>
                <td style={{ fontSize: 12.5 }}>{a.diag}</td>
                <td style={{ fontSize: 12.5 }}>{a.tx}</td>
                <td className="mono">{a.next}</td>
                <td><RiskBadge risk={a.risk} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function VetKPI({ label, value, delta, sub, color, icon }) {
  const II = icon ? (Icon[icon] || Icon.dashboard) : null;
  return (
    <div className="card card-pad" style={{ minWidth: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div className="kpi-label">{label}</div>
        {II && <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--bg-sand)', color: 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><II size={14}/></div>}
      </div>
      <div className="kpi-value" style={{ color: color || 'var(--ink)' }}>{value}</div>
      <div className="kpi-sub">
        {delta != null && <span className={delta >= 0 ? 'delta-up' : 'delta-down'} style={{ marginRight: 6 }}>{delta >= 0 ? '▲' : '▼'} {Math.abs(delta).toFixed(1)}%</span>}
        {sub}
      </div>
    </div>
  );
}

function AnimalStatusBadge({ status }) {
  const map = {
    'Sano': 'badge-green', 'Observación': 'badge-gold', 'Sospechoso': 'badge-gold',
    'Tratamiento': 'badge-blue', 'Recuperado': 'badge-green', 'Aislado': 'badge-violet',
    'Crítico': 'badge-red', 'Baja': 'badge-gray',
  };
  return <span className={`badge ${map[status] || 'badge-gray'}`}><span className="dot"/> {status}</span>;
}

function RiskBadge({ risk }) {
  const map = { 'Bajo': 'badge-green', 'Medio': 'badge-gold', 'Alto': 'badge-red', 'Crítico': 'badge-red' };
  return <span className={`badge ${map[risk] || 'badge-gray'}`}>{risk}</span>;
}

// ============== ANIMALS LIST ==============
function VetAnimalsScreen({ onOpen }) {
  const [filter, setFilter] = useState('Todos');
  const tabs = ['Todos', 'Sano', 'Observación', 'Tratamiento', 'Aislado', 'Crítico', 'Recuperado'];
  const filtered = filter === 'Todos' ? VET.animals : VET.animals.filter(a => a.status === filter);
  return (
    <div>
      <SectionHeader eyebrow="Seguimiento individual" title="Animales en seguimiento" sub="Salud, diagnóstico, tratamiento y próximos controles por animal"
        actions={<><button className="btn btn-secondary"><Icon.filter size={14}/> Filtros</button><button className="btn btn-primary"><Icon.plus size={14}/> Registrar control</button></>} />
      <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
        {tabs.map(t => <button key={t} className={`btn btn-sm ${filter === t ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter(t)}>{t}</button>)}
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>ID</th><th>Caravana</th><th>Lote</th><th>Corral</th><th>Raza</th><th>Peso</th><th>Estado</th><th>Diagnóstico</th><th>Tratamiento</th><th>Próx. control</th><th>Riesgo</th><th>Vet</th></tr></thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id} className="row-hover" onClick={() => onOpen(a.id)}>
                <td className="mono" style={{ fontSize: 11.5 }}>{a.id}</td>
                <td className="mono">{a.carav}</td>
                <td className="mono">{a.lote}</td>
                <td className="mono">{a.corral}</td>
                <td>{a.breed}</td>
                <td className="mono">{a.weight} kg</td>
                <td><AnimalStatusBadge status={a.status} /></td>
                <td style={{ fontSize: 12 }}>{a.diag}</td>
                <td style={{ fontSize: 12 }}>{a.tx}</td>
                <td className="mono">{a.next}</td>
                <td><RiskBadge risk={a.risk}/></td>
                <td style={{ fontSize: 12 }}>{a.vet}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============== ANIMAL SHEET ==============
function VetAnimalSheet({ animalId, goBack }) {
  const a = VET.animals.find(x => x.id === animalId) || VET.animals[0];
  return (
    <div>
      <button className="btn btn-ghost btn-sm" onClick={goBack} style={{ marginBottom: 12 }}>← Volver al listado</button>
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 14 }}>
        <div style={{ padding: 28, background: 'var(--grad-hero)', color: '#fff', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at top right, rgba(56,189,248,.18), transparent 50%)' }}/>
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20 }}>
            <div>
              <div className="mono" style={{ fontSize: 11.5, color: '#7CDDB6', letterSpacing: '.04em' }}>{a.id} · Caravana {a.carav}</div>
              <div className="display" style={{ fontSize: 30, fontWeight: 700, marginTop: 6, letterSpacing: '-0.02em' }}>Ficha sanitaria</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
                <AnimalStatusBadge status={a.status} />
                <RiskBadge risk={a.risk} />
                <span className="badge badge-cyan">{a.breed} · {a.age}</span>
                <span className="badge" style={{ background: 'rgba(255,255,255,.08)', color: '#fff', border: '1px solid rgba(255,255,255,.18)' }}>{a.lote} · {a.corral}</span>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                ['Peso actual', `${a.weight} kg`],
                ['Veterinario', a.vet],
                ['Último control', a.last],
                ['Próximo control', a.next],
              ].map(([k, v], i) => (
                <div key={i} style={{ padding: 12, background: 'rgba(255,255,255,.06)', borderRadius: 10, border: '1px solid rgba(255,255,255,.08)' }}>
                  <div style={{ fontSize: 10, color: '#7CDDB6', textTransform: 'uppercase', letterSpacing: '.08em' }}>{k}</div>
                  <div className="display mono" style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 14 }}>
        <div className="card card-pad-lg">
          <div className="display" style={{ fontSize: 16, fontWeight: 600 }}>Historial sanitario</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>Trazabilidad blockchain · cada evento firmado</div>
          <div style={{ marginTop: 18, position: 'relative', paddingLeft: 28 }}>
            <div style={{ position: 'absolute', left: 9, top: 6, bottom: 6, width: 2, background: 'var(--line)' }}/>
            {[
              { d: '16/02', l: 'Ingreso al feedlot', sub: 'Peso 240 kg · Adaptación 7d', hash: '0xc81…772', status: 'done' },
              { d: '17/02', l: 'Revisión inicial', sub: 'Estado sanitario óptimo · Dr. Aguirre', hash: '0x9e2…3aa', status: 'done' },
              { d: '18/02', l: 'Vacunación · Clostridial 9 vías', sub: 'Aplicada IM · próxima dosis 14/08', hash: '0xa10…b3e', status: 'done' },
              { d: '20/02', l: 'Antiparasitario · Ivermectina', sub: '0,2 mg/kg SC · única dosis', hash: '0xb72…011', status: 'done' },
              { d: '15/03', l: 'Pesada intermedia', sub: 'Peso 286 kg · ADG 1,53 kg/d', hash: '0x6d4…85f', status: 'done' },
              { d: '24/05', l: 'Síntoma observado · tos seca', sub: 'Detección visual operador · 2do día consecutivo', hash: '0x2c3…9b1', status: 'done' },
              { d: '25/05', l: 'Diagnóstico CRB', sub: 'Confirmado · Dr. Aguirre · gravedad media', hash: '0x3f8…64e', status: 'done' },
              { d: '26/05', l: 'Tratamiento iniciado · Florfenicol', sub: 'TX-241 · día 2/5 · carencia hasta 04/07', hash: '0xd9b…231', status: 'current' },
              { d: '28/05', l: 'Reevaluación clínica', sub: 'Programada · post-tratamiento', hash: '—', status: 'pending' },
              { d: '04/07', l: 'Habilitado para faena', sub: 'Post carencia · trazabilidad completa', hash: '—', status: 'pending' },
            ].map((e, i) => (
              <div key={i} style={{ position: 'relative', marginBottom: 18 }}>
                <div style={{ position: 'absolute', left: -27, top: 2, width: 22, height: 22, borderRadius: 999,
                  background: e.status === 'done' ? 'var(--green-700)' : e.status === 'current' ? 'var(--gold)' : '#fff',
                  border: e.status === 'pending' ? '1.5px solid var(--line)' : 'none',
                  color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: e.status === 'current' ? '0 0 0 3px rgba(245,165,36,.25)' : 'none' }}>
                  {e.status !== 'pending' ? <Icon.check size={11}/> : <span style={{ color: 'var(--ink-4)', fontSize: 10 }}>•</span>}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600 }}>{e.l}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 3 }}>{e.sub}</div>
                    <div className="mono" style={{ fontSize: 10.5, color: 'var(--green-700)', marginTop: 4 }}>{e.hash}</div>
                  </div>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{e.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card card-pad">
            <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Evolución de peso</div>
            <div style={{ marginTop: 10 }}>
              <LineArea data={[
                { x: '16/02', v: 240 }, { x: '15/03', v: 286 }, { x: '12/04', v: 318 },
                { x: '30/04', v: 330 }, { x: '15/05', v: 342 }, { x: '24/05', v: 348 }, { x: '26/05', v: 348 },
              ]} height={140} color="#00A878" />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 12 }}>
              <span style={{ color: 'var(--ink-3)' }}>ADG promedio</span>
              <span className="mono" style={{ fontWeight: 700 }}>1,12 kg/día <span style={{ color: 'var(--red)', fontSize: 11 }}>(vs lote 1,52)</span></span>
            </div>
          </div>

          <div className="card card-pad">
            <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Acciones rápidas</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 12 }}>
              <button className="btn btn-primary btn-sm">Registrar control</button>
              <button className="btn btn-secondary btn-sm">Aplicar medicamento</button>
              <button className="btn btn-secondary btn-sm">Aplicar vacuna</button>
              <button className="btn btn-secondary btn-sm">Enviar a aislamiento</button>
              <button className="btn btn-secondary btn-sm">Adjuntar evidencia</button>
              <button className="btn btn-dark btn-sm"><Icon.ai size={11}/> Consultar AgroAI Vet</button>
            </div>
          </div>

          <div className="card card-pad" style={{ background: 'var(--cyan-soft)', borderColor: '#BAE6FD' }}>
            <div className="h-eyebrow" style={{ color: '#0369A1' }}>Carencia activa</div>
            <div className="display" style={{ fontSize: 15, fontWeight: 600, marginTop: 6, color: '#0C4A6E' }}>No apto para faena hasta 04/07</div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 4 }}>Período de retiro · Florfenicol 30% · 37 días desde última aplicación</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============== TREATMENTS ==============
function VetTreatmentsScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Tratamientos" title="Tratamientos sanitarios" sub="Protocolos activos, dosis, carencias y responsables" actions={<button className="btn btn-primary"><Icon.plus size={14}/> Nuevo tratamiento</button>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
        <VetKPI label="Tratamientos activos" value="14" sub="6 finalizan esta semana" icon="pill" color="var(--cyan-2)" />
        <VetKPI label="Dosis pendientes hoy" value="8" sub="3 c/24h · 5 c/48h" icon="check" color="var(--gold)" />
        <VetKPI label="Animales en carencia" value="5" sub="No aptos para faena" icon="alert" color="var(--violet)" />
        <VetKPI label="Costo último 30d" value="USD 18.450" delta={6.2} icon="dollar" />
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>ID</th><th>Animal / Grupo</th><th>Diagnóstico</th><th>Medicamento</th><th>Dosis</th><th>Vía</th><th>Día</th><th>Carencia</th><th>Faena apta</th><th>Responsable</th><th>Estado</th></tr></thead>
          <tbody>
            {VET.treatments.map(t => (
              <tr key={t.id} className="row-hover">
                <td className="mono" style={{ fontSize: 11.5 }}>{t.id}</td>
                <td className="mono" style={{ fontSize: 12 }}>{t.animal}</td>
                <td style={{ fontSize: 12.5 }}>{t.diag}</td>
                <td><span style={{ fontWeight: 600 }}>{t.med}</span></td>
                <td className="mono">{t.dose}</td>
                <td><span className="badge badge-gray">{t.via}</span></td>
                <td className="mono">{t.day}</td>
                <td className="mono">{t.carencia}</td>
                <td className="mono">{t.faenaApta}</td>
                <td>{t.responsable}</td>
                <td><span className={`badge ${t.state === 'Completado' ? 'badge-green' : t.state === 'Crítico' ? 'badge-red' : 'badge-blue'}`}>{t.state}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============== VACCINATION ==============
function VetVaccinationScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Plan vacunal" title="Vacunación" sub="Cobertura · próximas dosis · certificados SENASA" actions={<button className="btn btn-primary"><Icon.plus size={14}/> Registrar aplicación</button>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
        <VetKPI label="Cobertura general" value="96%" delta={1.4} color="var(--green-700)" icon="shield" />
        <VetKPI label="Aplicadas (mes)" value="412" icon="spark" />
        <VetKPI label="Pendientes" value="38" sub="BYC-002 · BYC-003" color="var(--gold)" icon="alert" />
        <VetKPI label="Próx. vencimiento" value="03/06" sub="IBR/BVD refuerzo BYC-003" icon="check" />
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>Vacuna</th><th>Lote</th><th>Aplicadas</th><th>Pendientes</th><th>Cobertura</th><th>Laboratorio</th><th>Próxima</th><th>Certificado</th></tr></thead>
          <tbody>
            {VET.vaccines.map((v, i) => (
              <tr key={i} className="row-hover">
                <td><span style={{ fontWeight: 600 }}>{v.name}</span></td>
                <td className="mono">{v.lote}</td>
                <td className="mono">{v.applied}</td>
                <td className="mono">{v.due}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div className="progress-track" style={{ flex: 1, minWidth: 80 }}><div className="progress-fill" style={{ width: `${v.coverage}%`, background: v.coverage === 100 ? 'var(--green-700)' : v.coverage > 90 ? 'var(--cyan-2)' : 'var(--gold)' }}/></div>
                    <span className="mono" style={{ fontSize: 11.5, fontWeight: 600, minWidth: 38 }}>{v.coverage}%</span>
                  </div>
                </td>
                <td style={{ fontSize: 12.5 }}>{v.lab}</td>
                <td className="mono">{v.next}</td>
                <td><span className="badge badge-green"><Icon.check size={10}/> SENASA</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============== MEDICATIONS STOCK ==============
function VetMedsScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Stock sanitario" title="Medicamentos e insumos veterinarios" sub="Inventario, vencimientos, alertas de reposición y trazabilidad de uso" actions={<><button className="btn btn-secondary"><Icon.download size={14}/> Exportar</button><button className="btn btn-primary"><Icon.plus size={14}/> Reponer stock</button></>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
        <VetKPI label="Items en stock" value="34" />
        <VetKPI label="Stock bajo" value="4" color="var(--gold)" icon="alert" />
        <VetKPI label="Próximos a vencer" value="2" color="var(--gold)" icon="alert" />
        <VetKPI label="Costo inventario" value="USD 32.180" />
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>Producto</th><th>Principio activo</th><th>Stock</th><th>Mínimo</th><th>Vencimiento</th><th>Carencia</th><th>Costo unit.</th><th>Estado</th></tr></thead>
          <tbody>
            {VET.meds.map((m, i) => (
              <tr key={i} className="row-hover">
                <td><span style={{ fontWeight: 600 }}>{m.name}</span></td>
                <td style={{ fontSize: 12, color: 'var(--ink-3)' }}>{m.principle}</td>
                <td className="mono">{m.stock}</td>
                <td className="mono" style={{ color: 'var(--ink-4)' }}>{m.min}</td>
                <td className="mono">{m.expire}</td>
                <td className="mono">{m.carencia}</td>
                <td className="mono">${m.cost}</td>
                <td><span className={`badge ${m.status === 'OK' ? 'badge-green' : m.status === 'Crítico' ? 'badge-red' : 'badge-gold'}`}>{m.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============== WELFARE ==============
function VetWelfareScreen() {
  const ok = VET.welfareChecklist.filter(w => w.status === 'ok').length;
  const warn = VET.welfareChecklist.filter(w => w.status === 'warn').length;
  return (
    <div>
      <SectionHeader eyebrow="Bienestar animal" title="Auditoría de bienestar" sub="Indicadores clave · evidencia para inversores y exportación" actions={<><button className="btn btn-secondary"><Icon.download size={14}/> Reporte</button><button className="btn btn-primary"><Icon.plus size={14}/> Nueva auditoría</button></>} />

      <div className="card card-pad-lg" style={{ background: 'linear-gradient(140deg, #071A2D, #00845C)', color: '#fff', marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ position: 'relative', width: 110, height: 110 }}>
            <svg width="110" height="110">
              <circle cx="55" cy="55" r="48" stroke="rgba(255,255,255,.12)" strokeWidth="8" fill="none"/>
              <circle cx="55" cy="55" r="48" stroke="#00C896" strokeWidth="8" fill="none"
                strokeDasharray={2*Math.PI*48} strokeDashoffset={2*Math.PI*48 * (1 - 0.88)}
                strokeLinecap="round" transform="rotate(-90 55 55)" />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div className="display" style={{ fontSize: 32, fontWeight: 700 }}>88</div>
              <div style={{ fontSize: 10, color: '#7CDDB6', letterSpacing: '.1em' }}>/ 100</div>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.14em', color: '#7CDDB6', fontWeight: 600 }}>Índice de Bienestar Animal</div>
            <div className="display" style={{ fontSize: 26, fontWeight: 700, marginTop: 6 }}>Bueno · auditado</div>
            <div style={{ fontSize: 13, color: '#CFE2F1', marginTop: 8, lineHeight: 1.55 }}>
              {ok} de {VET.welfareChecklist.length} indicadores en estado óptimo. {warn} requieren atención (sombra/refugio, cojeras, estrés térmico). Reportable para certificación de exportación.
            </div>
          </div>
          <button className="btn btn-gold">Generar certificado</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
        {VET.welfareChecklist.map((w, i) => (
          <div key={i} className="card card-pad" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: w.status === 'ok' ? 'var(--green-50)' : 'rgba(245,165,36,.10)', color: w.status === 'ok' ? 'var(--green-800)' : '#8a5a0a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {w.status === 'ok' ? <Icon.check size={16}/> : <Icon.alert size={16}/>}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{w.l}</div>
              <div className="progress-track" style={{ marginTop: 6 }}><div className="progress-fill" style={{ width: `${w.score}%`, background: w.status === 'ok' ? 'var(--green-700)' : 'var(--gold)' }}/></div>
            </div>
            <div className="mono" style={{ fontWeight: 700, fontSize: 18, color: w.status === 'ok' ? 'var(--green-700)' : 'var(--gold)' }}>{w.score}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============== BIOSECURITY ==============
function VetBiosecScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Bioseguridad" title="Protocolos y prevención de brotes" sub="Control de ingresos, higiene, aislamiento y manejo de residuos" actions={<button className="btn btn-primary"><Icon.plus size={14}/> Nueva auditoría</button>} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 18 }}>
        <VetKPI label="Protocolos cumplidos" value="8/10" color="var(--green-700)" icon="shield" />
        <VetKPI label="Atenciones requeridas" value="2" sub="Aislamiento, roedores" color="var(--gold)" icon="alert" />
        <VetKPI label="Stock crítico" value="1" sub="Ivermectina + Florfenicol" color="var(--red)" icon="alert" />
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--line)' }}>
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Checklist de bioseguridad · Feedlot Córdoba Norte</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>Auditoría · semana 22 mayo</div>
        </div>
        <div>
          {VET.biosecurity.map((b, i) => {
            const stateInfo = {
              'OK': { color: 'var(--green-700)', bg: 'var(--green-50)', icon: <Icon.check size={14}/> },
              'Atención': { color: '#8a5a0a', bg: '#FFF4D4', icon: <Icon.alert size={14}/> },
              'Crítico': { color: '#B43232', bg: 'var(--red-soft)', icon: <Icon.alert size={14}/> },
            }[b.state] || { color: 'var(--ink-3)', bg: 'var(--bg-muted)', icon: null };
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderBottom: i < VET.biosecurity.length - 1 ? '1px solid var(--line-soft)' : 'none' }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: stateInfo.bg, color: stateInfo.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{stateInfo.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600 }}>{b.l}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>{b.detail}</div>
                </div>
                <span className="badge" style={{ background: stateInfo.bg, color: stateInfo.color, border: `1px solid ${stateInfo.color}40` }}>{b.state}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============== ALERTS ==============
function VetAlertsScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Centro sanitario" title="Alertas veterinarias" sub={`${VET.alerts.filter(a=>a.sev==='Crítica').length} críticas · ${VET.alerts.filter(a=>a.sev==='Alta').length} altas · monitor continuo`} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {VET.alerts.map((a, i) => {
          const II = Icon[a.icon] || Icon.alert;
          const sevMap = { 'Crítica': 'badge-red', 'Alta': 'badge-gold', 'Media': 'badge-blue', 'Baja': 'badge-gray' };
          return (
            <div key={i} className="card" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 42, height: 42, borderRadius: 10, background: a.sev === 'Crítica' ? 'rgba(239,68,68,.10)' : 'var(--bg-sand)', color: a.sev === 'Crítica' ? '#EF4444' : 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><II size={18}/></div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className={`badge ${sevMap[a.sev]}`}>{a.sev}</span>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{a.t}</span>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 4 }}>{a.d}</div>
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-4)' }}>{a.when}</div>
              <button className="btn btn-secondary btn-sm">Atender <Icon.arrowRight size={11}/></button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============== AI VET PAGE ==============
function VetAIPage() {
  return (
    <div>
      <SectionHeader eyebrow="AgroAI Vet" title="Tu copiloto sanitario" sub="Detección de patrones, priorización clínica y reportes automáticos. Acceso a 1.250 fichas individuales y trazabilidad on-chain." />

      <div className="card card-pad-lg" style={{ background: 'linear-gradient(140deg, #071A2D, #00845C)', color: '#fff', marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(56,189,248,.18)', color: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.ai size={22}/></div>
          <div style={{ flex: 1 }}>
            <div className="display" style={{ fontSize: 18, fontWeight: 700 }}>Hola Dr. Aguirre. Esto detecté hoy:</div>
            <ul style={{ paddingLeft: 18, marginTop: 12, lineHeight: 1.8, fontSize: 13.5, color: '#CFE2F1' }}>
              <li><strong style={{ color: '#fff' }}>Patrón respiratorio creciente en Corral C-08</strong> — 3 casos CRB en 72h. Probabilidad brote: 72%. Recomendación: aislamiento preventivo + profilaxis grupal.</li>
              <li><strong style={{ color: '#fff' }}>Carencia activa en 5 animales</strong> — no aptos para faena hasta 04/07 (Florfenicol) y 14/06 (Meloxicam).</li>
              <li><strong style={{ color: '#fff' }}>30 dosis pendientes IBR/BVD en BYC-003</strong> — vence el 03/06. Cobertura caerá del 96% al 92,7%.</li>
              <li><strong style={{ color: '#fff' }}>Stock crítico: Ivermectina</strong> — 8 unidades vs mínimo 15. Reposición urgente.</li>
            </ul>
            <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
              <button className="btn btn-gold btn-sm">Generar protocolo C-08</button>
              <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,.08)', color: '#fff' }}>Reporte para administrador</button>
              <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,.08)', color: '#fff' }}>Resumen para inversores</button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 14 }}>
        <div className="card card-pad-lg">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: 'var(--cyan-soft)', color: '#0369A1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.ai size={15}/></div>
            <div>
              <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Consultá en lenguaje natural</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>10 capacidades especializadas activas</div>
            </div>
          </div>
          <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
            <input className="input" placeholder='ej. ¿Qué animales requieren atención hoy?' />
            <button className="btn btn-primary"><Icon.send size={14}/></button>
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
            {[
              '¿Qué corrales tienen mayor riesgo?',
              'Priorizá mi recorrida sanitaria',
              '¿Hay riesgo de brote?',
              'Generá reporte semanal',
              'Compará BYC-001 vs BYC-003',
              '¿Qué tratamientos vencen hoy?',
              'Mostrame animales en carencia',
            ].map(s => <button key={s} className="btn btn-secondary btn-sm">{s}</button>)}
          </div>
        </div>

        <div className="card card-pad">
          <div className="display" style={{ fontSize: 14.5, fontWeight: 600 }}>Capacidades clínicas</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 12 }}>Análisis automático sobre datos sanitarios</div>
          {[
            'Detección temprana de brotes',
            'Priorización clínica diaria',
            'Análisis de patrones de síntomas',
            'Predicción de riesgo por corral',
            'Cálculo de impacto sobre rentabilidad',
            'Generación de reportes técnicos',
            'Reportes ejecutivos para administrador',
            'Reportes simples para inversores',
            'Sugerencia de protocolos',
            'Alertas de carencia y faena',
          ].map((c, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: i < 9 ? '1px solid var(--line-soft)' : 'none', fontSize: 12.5 }}>
              <Icon.check size={11}/> {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============== ISOLATION ==============
function VetIsolationScreen() {
  const isolated = VET.animals.filter(a => a.status === 'Aislado');
  return (
    <div>
      <SectionHeader eyebrow="Aislamiento sanitario" title="Cuarentena y observación" sub={`${isolated.length} animales en aislamiento · capacidad 60%`} actions={<button className="btn btn-primary"><Icon.plus size={14}/> Enviar a aislamiento</button>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 18 }}>
        <VetKPI label="En aislamiento" value={isolated.length} color="var(--violet)" icon="shield" />
        <VetKPI label="Riesgo de contagio" value="Bajo" sub="Protocolo activo" color="var(--green-700)" icon="check" />
        <VetKPI label="Capacidad sector" value="60%" sub="Aisl-1 · 3 de 5 lugares" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
        {isolated.map(a => (
          <div key={a.id} className="card card-pad" style={{ borderLeft: '4px solid var(--violet)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-4)' }}>{a.id} · {a.lote}</div>
                <div className="display" style={{ fontSize: 15, fontWeight: 600, marginTop: 4 }}>{a.diag}</div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 6 }}>{a.tx}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <RiskBadge risk={a.risk}/>
                <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)', marginTop: 6 }}>{a.corral}</div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 12 }}>
              <Mini label="Peso" value={`${a.weight} kg`} />
              <Mini label="Último control" value={a.last} />
              <Mini label="Próximo" value={a.next} />
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
              <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}>Ver ficha</button>
              <button className="btn btn-primary btn-sm" style={{ flex: 1 }}>Registrar control</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============== MORTALITY ==============
function VetMortalityScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Mortalidad" title="Registro de bajas y causas" sub="0,7% acumulado · por debajo del umbral esperado (<1%)" actions={<button className="btn btn-primary"><Icon.plus size={14}/> Registrar baja</button>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 18 }}>
        <VetKPI label="Mortalidad acumulada" value="0,7%" sub="9 cabezas / 1.250" color="var(--green-700)" icon="alert" />
        <VetKPI label="Último 30 días" value="2 bajas" sub="1 respiratoria, 1 trauma" />
        <VetKPI label="Impacto económico" value="USD 14.580" sub="Cubierto por seguro" />
        <VetKPI label="Umbral objetivo" value="<1%" color="var(--green-700)" />
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>Fecha</th><th>ID animal</th><th>Lote</th><th>Causa probable</th><th>Diagnóstico confirmado</th><th>Tratamiento previo</th><th>Necropsia</th><th>Responsable</th></tr></thead>
          <tbody>
            {[
              { d: '18/05', id: 'AR-CBA-000148', lote: 'BYC-001', causa: 'Respiratoria', diag: 'CRB severo', tx: 'Florfenicol + Meloxicam · 3 días', necro: 'Confirmada', resp: 'Dr. Aguirre' },
              { d: '04/05', id: 'AR-SF-000312', lote: 'BYC-003', causa: 'Traumática', diag: 'Fractura miembro post.', tx: '—', necro: 'No requerida', resp: 'Dra. Méndez' },
              { d: '22/04', id: 'AR-CBA-000095', lote: 'BYC-001', causa: 'Respiratoria', diag: 'Neumonía', tx: 'Oxitetraciclina · 5 días', necro: 'Confirmada', resp: 'Dr. Aguirre' },
              { d: '11/04', id: 'AR-BA-000455', lote: 'BYC-005', causa: 'Metabólica', diag: 'Acidosis ruminal', tx: 'Bicarbonato + ajuste TMR', necro: 'Confirmada', resp: 'Dr. Aguirre' },
            ].map((r, i) => (
              <tr key={i} className="row-hover">
                <td className="mono">{r.d}</td>
                <td className="mono" style={{ fontSize: 11.5 }}>{r.id}</td>
                <td className="mono">{r.lote}</td>
                <td>{r.causa}</td>
                <td style={{ fontSize: 12.5 }}>{r.diag}</td>
                <td style={{ fontSize: 12 }}>{r.tx}</td>
                <td><span className={`badge ${r.necro === 'Confirmada' ? 'badge-green' : 'badge-gray'}`}>{r.necro}</span></td>
                <td>{r.resp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============== CONTROLS LIST ==============
function VetControlsScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Controles sanitarios" title="Controles programados y realizados" sub="Individual, grupal, rutinario, por alerta o pre-egreso" actions={<button className="btn btn-primary"><Icon.plus size={14}/> Nuevo control</button>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
        <VetKPI label="Pendientes hoy" value="7" color="var(--gold)" icon="check" />
        <VetKPI label="Completados (semana)" value="42" delta={8.2} color="var(--green-700)" />
        <VetKPI label="Programados próx. 7d" value="18" />
        <VetKPI label="Tiempo prom. respuesta" value="3,4 h" sub="Alerta → control" />
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>Fecha</th><th>Tipo</th><th>Objetivo</th><th>Veterinario</th><th>Operador apoyo</th><th>Prioridad</th><th>Estado</th></tr></thead>
          <tbody>
            {[
              { d: '26/05 11:00', t: 'Por alerta · CRB', obj: 'Corral C-08 · 8 animales', vet: 'Dr. Aguirre', op: 'M. Quiroga', prio: 'Crítica', state: 'Programado' },
              { d: '26/05 09:30', t: 'Rutinario', obj: 'Aisl-1 · 3 animales', vet: 'Dr. Aguirre', op: '—', prio: 'Alta', state: 'En curso' },
              { d: '26/05 08:30', t: 'Por alerta', obj: 'AR-SF-000388 · bajo consumo', vet: 'Dra. Méndez', op: 'L. Castro', prio: 'Media', state: 'Programado' },
              { d: '25/05', t: 'Rutinario', obj: 'BYC-001 · muestreo 30 cabezas', vet: 'Dr. Aguirre', op: 'M. Quiroga', prio: 'Media', state: 'Completado' },
              { d: '24/05', t: 'Ingreso', obj: 'BYC-002 · próxima carga', vet: 'Dra. Méndez', op: 'L. Castro', prio: 'Alta', state: 'Programado' },
              { d: '23/05', t: 'Post-tratamiento', obj: 'AR-BA-000572', vet: 'Dr. Aguirre', op: '—', prio: 'Alta', state: 'Completado' },
              { d: '22/05', t: 'Mortandad', obj: 'Necropsia AR-CBA-000148', vet: 'Dr. Aguirre', op: '—', prio: 'Alta', state: 'Completado' },
            ].map((c, i) => (
              <tr key={i} className="row-hover">
                <td className="mono">{c.d}</td>
                <td><span className="badge badge-blue">{c.t}</span></td>
                <td style={{ fontSize: 12.5 }}>{c.obj}</td>
                <td>{c.vet}</td>
                <td style={{ fontSize: 12, color: 'var(--ink-3)' }}>{c.op}</td>
                <td><span className={`badge ${c.prio === 'Crítica' || c.prio === 'Alta' ? 'badge-red' : 'badge-gold'}`}>{c.prio}</span></td>
                <td><span className={`badge ${c.state === 'Completado' ? 'badge-green' : c.state === 'En curso' ? 'badge-gold' : 'badge-gray'}`}>{c.state}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============== REPORTS ==============
function VetReportsScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Reportes sanitarios" title="Generación de informes" sub="Para inversor, administrador, auditoría, exportación o frigorífico" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {[
          { t: 'Reporte sanitario semanal', d: 'Estado general, casos abiertos, tratamientos, vacunación y mortandad.', who: 'Administrador General', icon: 'doc' },
          { t: 'Reporte para inversor', d: 'Lenguaje simple. Índice sanitario, bienestar, tratamientos relevantes, impacto en rendimiento.', who: 'Inversor del lote', icon: 'user' },
          { t: 'Reporte técnico veterinario', d: 'Diagnósticos, protocolos, dosis, carencias, hallazgos y recomendaciones.', who: 'Equipo veterinario', icon: 'pill' },
          { t: 'Reporte bienestar animal', d: 'Índice 88/100 + evidencias para certificación de exportación.', who: 'Exportación · UE', icon: 'check' },
          { t: 'Reporte bioseguridad', d: 'Protocolos cumplidos, brechas, capacitación y stock crítico.', who: 'Auditoría · SENASA', icon: 'shield' },
          { t: 'Reporte de carencias', d: 'Animales no aptos para faena · fecha de habilitación.', who: 'Frigorífico', icon: 'alert' },
        ].map((r, i) => {
          const II = Icon[r.icon];
          return (
            <div key={i} className="card card-pad" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--cyan-soft)', color: '#0369A1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><II size={17}/></div>
              <div className="display" style={{ fontSize: 15, fontWeight: 600, marginTop: 14 }}>{r.t}</div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 6, flex: 1 }}>{r.d}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 10 }}>Para: {r.who}</div>
              <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
                <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}>Vista previa</button>
                <button className="btn btn-primary btn-sm" style={{ flex: 1 }}><Icon.download size={11}/> Generar</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function VetDocsScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Documentación sanitaria" title="Repositorio veterinario" sub="Certificados, protocolos, planes vacunales y auditorías firmadas" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          ['Plan vacunal anual 2026', '02/01/2026', 'Plan'],
          ['Protocolo CRB · Florfenicol', '15/03/2026', 'Protocolo'],
          ['Certificado SENASA · BYC-001', '14/02/2026', 'SENASA'],
          ['Certificado SENASA · BYC-003', '20/01/2026', 'SENASA'],
          ['Auditoría bienestar animal 05/2026', '22/05/2026', 'Auditoría'],
          ['Auditoría bioseguridad Q1 2026', '15/04/2026', 'Auditoría'],
          ['Necropsia AR-CBA-000148', '18/05/2026', 'Necropsia'],
          ['Informe sanitario mensual abril', '03/05/2026', 'Informe'],
          ['Habilitación exportación UE', '12/03/2026', 'Habilitación'],
        ].map((d, i) => (
          <div key={i} className="card card-pad" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 46, background: 'var(--bg-sand)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-3)' }}><Icon.doc size={16}/></div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{d[0]}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{d[1]} · <span className="badge badge-cyan">{d[2]}</span></div>
            </div>
            <button className="btn btn-ghost btn-sm"><Icon.download size={13}/></button>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, {
  VET, VET_NAV, VetDashboard, VetAnimalsScreen, VetAnimalSheet, VetTreatmentsScreen,
  VetVaccinationScreen, VetMedsScreen, VetIsolationScreen, VetMortalityScreen,
  VetWelfareScreen, VetBiosecScreen, VetAlertsScreen, VetAIPage, VetControlsScreen,
  VetReportsScreen, VetDocsScreen, AnimalStatusBadge, RiskBadge,
});
