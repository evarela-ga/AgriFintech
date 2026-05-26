// Main App orchestrator for BeefYield Capital

function App() {
  // top-level routing
  const [appState, setAppState] = useState({ view: 'landing', role: 'admin' }); // landing | login | app
  const [view, setView] = useState('admin-dashboard');
  const [aiOpen, setAiOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [oppFlow, setOppFlow] = useState({ open: false, loteId: null, mode: 'detail' });
  const [showInvestModal, setShowInvestModal] = useState(false);
  const [showRoleSwitch, setShowRoleSwitch] = useState(false);
  const [vetAnimalId, setVetAnimalId] = useState('AR-CBA-000219');
  // Onboarding state
  const [showWelcome, setShowWelcome] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [checklistDone, setChecklistDone] = useState([]);
  const [checklistHidden, setChecklistHidden] = useState(false);

  const goLanding = () => setAppState({ view: 'landing' });
  const goLogin = (target, opts) => {
    if (typeof target === 'string') setAppState({ view: 'login', preselect: opts?.preselect, target: opts?.target });
    else setAppState(target);
  };
  const enterApp = ({ role, target }) => {
    setAppState({ view: 'app', role });
    setShowWelcome(true);
    setTourStep(0);
    setTourActive(false);
    setChecklistDone([]);
    setChecklistHidden(false);
    if (target) {
      setView(target);
    } else {
      setView({ admin: 'admin-dashboard', operator: 'op-dashboard', maintenance: 'mt-dashboard', investor: 'inv-dashboard', vet: 'vet-dashboard' }[role]);
    }
  };

  const startTour = () => {
    setShowWelcome(false);
    setTourStep(0);
    setTourActive(true);
  };
  const closeTour = () => setTourActive(false);
  const nextTour = () => {
    const tour = window.TOURS[appState.role];
    if (tour && tourStep < tour.steps.length - 1) setTourStep(tourStep + 1);
  };
  const prevTour = () => { if (tourStep > 0) setTourStep(tourStep - 1); };
  const completeTour = () => {
    setTourActive(false);
    setChecklistDone(c => c.includes('tour') ? c : [...c, 'tour']);
  };
  const toggleChecklistItem = (id) => {
    setChecklistDone(c => c.includes(id) ? c.filter(x => x !== id) : [...c, id]);
  };
  const handleChecklistItem = (targetView, id) => {
    setView(targetView);
    setChecklistDone(c => c.includes(id) ? c : [...c, id]);
  };

  // Title and subtitle per view
  const titles = {
    'admin-dashboard': ['Dashboard ejecutivo', 'Comando AgriFintech · Live'],
    'admin-decisions': ['Centro de Decisiones', 'Recomendaciones priorizadas por AgroAI'],
    'admin-ai': ['AgroAI Command Center', 'Agente ejecutivo con acceso a toda la operación'],
    'admin-lotes': ['Lotes ganaderos', 'Cartera de activos productivos'],
    'admin-animals': ['Animales', 'Inventario individual trazable'],
    'admin-feedlots': ['Feedlots', '3 establecimientos operativos'],
    'admin-tokenization': ['Tokenización', 'Smart contracts simulados sobre red EVM'],
    'admin-passport': ['Pasaporte Digital del Lote', 'Trazabilidad blockchain completa'],
    'admin-opportunities': ['Oportunidades de inversión', 'Marketplace de lotes'],
    'admin-investors': ['Inversores', '128 inversores activos'],
    'admin-traceability': ['Trazabilidad integral', 'Pasaporte digital de los activos'],
    'admin-finance': ['Finanzas', 'Estado financiero consolidado'],
    'admin-liquidations': ['Liquidaciones', 'Distribución a inversores'],
    'admin-exports': ['Exportaciones', 'Comercio exterior · 5 destinos'],
    'admin-reports': ['Reportes', 'Generador de reportes inteligentes'],
    'admin-alerts': ['Alertas', 'Centro de alertas activas'],
    'admin-audit': ['Auditoría', 'Log de eventos del sistema'],
    'admin-config': ['Configuración', 'Ajustes generales'],
    'op-dashboard': ['Panel del operador', 'Operación diaria del feedlot'],
    'op-tasks': ['Mis tareas', 'Tareas del turno'],
    'mt-dashboard': ['Mantenimiento', 'Infraestructura y equipos'],
    'mt-orders': ['Órdenes de trabajo', 'Gestión de OT'],
    'inv-dashboard': ['Mi cartera', 'App del Inversor BeefYield'],
    'inv-club': ['BeefYield Club', 'Investor Experience Hub · gamificación responsable'],
    'inv-opportunities': ['Oportunidades', 'Lotes abiertos a inversión'],
    'inv-portfolio': ['Mis inversiones', 'Detalle de cada lote'],
    'inv-simulator': ['Simulador', 'Proyectá tu rendimiento'],
    'inv-traceability': ['Trazabilidad', 'Pasaporte digital de tus lotes'],
    'inv-liquidations': ['Liquidaciones', 'Historial de cobros'],
    'inv-reports': ['Reportes', 'Reportes mensuales y a demanda'],
    'inv-docs': ['Documentos', 'Tus contratos y comprobantes'],
    'inv-ai': ['Mi Asesor AgroAI', 'Tu asistente financiero personal'],
    'inv-profile': ['Perfil', 'Datos personales y KYC'],
    'admin-map': ['Mapa Estratégico', 'Centro de control geográfico del ecosistema'],
    'inv-map': ['Mapa de Mis Activos', 'Dónde está tu inversión hoy'],
    'op-map': ['Mapa Operativo Feedlot', 'Corrales, tareas y sensores en tiempo real'],
    'mt-map': ['Mapa de Infraestructura', 'Salud de equipos y activos físicos'],
    'vet-dashboard': ['Centro Sanitario', 'Salud y bienestar de los animales'],
    'vet-animals': ['Animales en seguimiento', 'Listado individual con estado clínico'],
    'vet-animal': ['Ficha sanitaria', 'Trazabilidad clínica individual del animal'],
    'vet-controls': ['Controles sanitarios', 'Programados, en curso y realizados'],
    'vet-treatments': ['Tratamientos', 'Protocolos activos · dosis · carencias'],
    'vet-vaccination': ['Vacunación', 'Cobertura y próximas dosis'],
    'vet-meds': ['Medicamentos · stock', 'Inventario sanitario y reposición'],
    'vet-isolation': ['Aislamiento', 'Animales en cuarentena sanitaria'],
    'vet-mortality': ['Mortalidad', 'Registro de bajas y causas'],
    'vet-welfare': ['Bienestar animal', 'Índice 88/100 · evidencia para exportación'],
    'vet-biosec': ['Bioseguridad', 'Protocolos de prevención de brotes'],
    'vet-alerts': ['Alertas sanitarias', 'Centro de alertas veterinarias'],
    'vet-ai': ['AgroAI Vet', 'Copiloto sanitario'],
    'vet-map': ['Mapa Sanitario', 'Estado clínico por corral'],
    'vet-reports': ['Reportes sanitarios', 'Informes para inversor, admin, auditoría y export'],
    'vet-docs': ['Documentación sanitaria', 'Certificados, protocolos y auditorías firmadas'],
    'learn': ['Centro de Aprendizaje', 'Academia AgroFintech · tutoriales por rol'],
  };
  const [title, sub] = titles[view] || ['BeefYield Capital', ''];

  // Render
  if (appState.view === 'landing') {
    return (
      <>
        <Landing go={(t, opts) => goLogin(t, opts)} />
      </>
    );
  }
  if (appState.view === 'login') {
    return <Login go={(arg) => typeof arg === 'string' ? setAppState({ view: arg }) : (arg.view === 'app' ? enterApp(arg) : setAppState(arg))} preselect={appState.preselect} />;
  }

  // App shell
  const role = appState.role;
  const renderView = () => {
    // Admin
    if (view === 'admin-dashboard') return <AdminDashboard />;
    if (view === 'admin-decisions') return <DecisionCenter />;
    if (view === 'admin-ai') return <AICommandPage />;
    if (view === 'admin-lotes') return <LotesScreen onOpenLote={(id) => { setView('admin-passport'); }} />;
    if (view === 'admin-animals') return <AnimalsScreen />;
    if (view === 'admin-feedlots') return <FeedlotsScreen />;
    if (view === 'admin-tokenization') return <TokenizationScreen />;
    if (view === 'admin-passport') return <DigitalPassport />;
    if (view === 'admin-opportunities') return <OpportunitiesAdminScreen />;
    if (view === 'admin-investors') return <InvestorsScreen />;
    if (view === 'admin-traceability') return <DigitalPassport />;
    if (view === 'admin-finance') return <FinanceScreen />;
    if (view === 'admin-liquidations') return <LiquidationsScreen />;
    if (view === 'admin-exports') return <ExportsScreen />;
    if (view === 'admin-reports') return <ReportsScreen />;
    if (view === 'admin-alerts') return <AlertsScreen />;
    if (view === 'admin-audit') return <AuditScreen />;
    if (view === 'admin-config') return <ConfigScreen />;
    // Operator
    if (view.startsWith('op-')) return <OperatorDashboard />;
    // Maintenance
    if (view.startsWith('mt-')) return <MaintenanceDashboard />;
    // Investor
    if (view === 'inv-dashboard') return <InvestorDashboard setView={setView} />;
    if (view === 'inv-club') return <ClubHub goView={setView} />;
    if (view === 'inv-opportunities') return <OpportunitiesScreen onSelect={(id, mode) => { setOppFlow({ open: true, loteId: id, mode }); if (mode === 'invest') setShowInvestModal(true); }} />;
    if (view === 'inv-portfolio') return <InvestorDashboard setView={setView} />;
    if (view === 'inv-simulator') return <InvestorSimulator />;
    if (view === 'inv-traceability') return <DigitalPassport />;
    if (view === 'inv-liquidations') return <InvestorLiquidations />;
    if (view === 'inv-reports') return <InvestorReports />;
    if (view === 'inv-docs') return <InvestorDocs />;
    if (view === 'inv-ai') return <AICommandPage />;
    if (view === 'inv-profile') return <InvestorProfile />;
    if (view === 'learn') return <LearningCenter role={role} onStartTour={startTour} onJump={setView} />;
    if (view === 'admin-map' || view === 'op-map' || view === 'mt-map' || view === 'inv-map' || view === 'vet-map') return <OperationsMap role={role} goView={setView} />;
    // Veterinario
    if (view === 'vet-dashboard') return <VetDashboard goView={setView} />;
    if (view === 'vet-animals') return <VetAnimalsScreen onOpen={(id) => { setVetAnimalId(id); setView('vet-animal'); }} />;
    if (view === 'vet-animal') return <VetAnimalSheet animalId={vetAnimalId} goBack={() => setView('vet-animals')} />;
    if (view === 'vet-controls') return <VetControlsScreen />;
    if (view === 'vet-treatments') return <VetTreatmentsScreen />;
    if (view === 'vet-vaccination') return <VetVaccinationScreen />;
    if (view === 'vet-meds') return <VetMedsScreen />;
    if (view === 'vet-isolation') return <VetIsolationScreen />;
    if (view === 'vet-mortality') return <VetMortalityScreen />;
    if (view === 'vet-welfare') return <VetWelfareScreen />;
    if (view === 'vet-biosec') return <VetBiosecScreen />;
    if (view === 'vet-alerts') return <VetAlertsScreen />;
    if (view === 'vet-ai') return <VetAIPage />;
    if (view === 'vet-reports') return <VetReportsScreen />;
    if (view === 'vet-docs') return <VetDocsScreen />;
    return <AdminDashboard />;
  };

  return (
    <div className="app-shell">
      <Sidebar role={role} view={view} setView={setView} open={sidebarOpen} onClose={() => setSidebarOpen(false)} onLogout={goLanding} />
      <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <Topbar title={title} sub={sub} onAI={() => setAiOpen(true)} onMenu={() => setSidebarOpen(true)} role={role} onSwitchRole={() => setShowRoleSwitch(true)} showAI={role !== 'maintenance' || true} />
        <div style={{ padding: '24px 28px', minWidth: 0 }}>
          {oppFlow.open && oppFlow.mode === 'detail' ? (
            <OpportunityDetail loteId={oppFlow.loteId} goBack={() => setOppFlow({ open: false })} onInvest={() => setShowInvestModal(true)} />
          ) : renderView()}
        </div>
      </div>

      <AIDrawer open={aiOpen} onClose={() => setAiOpen(false)} role={role} />

      {showInvestModal && (
        <InvestmentWizard loteId={oppFlow.loteId || 'BYC-002'} onClose={() => setShowInvestModal(false)} onComplete={() => { setShowInvestModal(false); setOppFlow({ open: false }); setView('inv-dashboard'); }} />
      )}

      {showRoleSwitch && (
        <Modal open onClose={() => setShowRoleSwitch(false)} title="Cambiar de rol" sub="Solo para demo · explora la plataforma desde distintas perspectivas" maxWidth={520}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              { id: 'admin', label: 'Administrador General', icon: 'user' },
              { id: 'investor', label: 'Inversor', icon: 'trend' },
              { id: 'operator', label: 'Operador', icon: 'cow' },
              { id: 'maintenance', label: 'Mantenimiento', icon: 'wrench' },
              { id: 'vet', label: 'Veterinario', icon: 'pill' },
            ].map(r => {
              const II = Icon[r.icon];
              const active = role === r.id;
              return (
                <button key={r.id} style={{
                  padding: 18, borderRadius: 12, textAlign: 'left',
                  border: active ? '1.5px solid var(--green-700)' : '1px solid var(--line)',
                  background: active ? 'var(--green-50)' : '#fff',
                }} onClick={() => { setShowRoleSwitch(false); enterApp({ role: r.id }); }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: active ? 'var(--green-800)' : 'var(--bg-sand)', color: active ? '#F5A524' : 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><II size={16}/></div>
                  <div style={{ fontWeight: 600, fontSize: 14, marginTop: 10 }}>{r.label}</div>
                </button>
              );
            })}
          </div>
        </Modal>
      )}

      {/* === ONBOARDING LAYER === */}
      {showWelcome && (
        <WelcomeScreen
          role={role}
          onStart={startTour}
          onSkip={() => setShowWelcome(false)}
          onDemo={() => { setShowWelcome(false); setView('learn'); }}
        />
      )}
      {tourActive && (
        <ProductTour
          role={role}
          stepIndex={tourStep}
          onNext={nextTour}
          onPrev={prevTour}
          onClose={closeTour}
          onComplete={completeTour}
          onJump={setView}
        />
      )}
      <ChecklistDock
        role={role}
        completed={checklistDone}
        onToggle={toggleChecklistItem}
        onItem={handleChecklistItem}
        onStartTour={() => { setTourStep(0); setTourActive(true); }}
        hidden={tourActive || showWelcome || checklistHidden}
        onDismiss={() => setChecklistHidden(true)}
      />
    </div>
  );
}

// AI Command Page (when accessed from sidebar)
function AICommandPage() {
  return (
    <div>
      <SectionHeader
        eyebrow="AgroAI Command Center"
        title="Tu copiloto AgriFintech"
        sub="10 agentes especializados con acceso a toda la operación: lotes, animales, inversores, mercado y trazabilidad."
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, marginBottom: 18 }}>
        {[
          { l: 'Ejecutivo', i: 'dashboard', active: true },
          { l: 'Financiero', i: 'dollar' },
          { l: 'Productivo', i: 'cow' },
          { l: 'Sanitario', i: 'pill' },
          { l: 'Mantenimiento', i: 'wrench' },
          { l: 'Riesgo', i: 'alert' },
          { l: 'Reportes', i: 'doc' },
          { l: 'Inversores', i: 'trend' },
          { l: 'Predictivo', i: 'spark' },
          { l: 'Auditoría', i: 'shield' },
        ].map((a, i) => {
          const II = Icon[a.i];
          return (
            <div key={i} className="card card-pad" style={{ textAlign: 'center', cursor: 'pointer', background: a.active ? 'linear-gradient(140deg, #071A2D, #00845C)' : '#fff', color: a.active ? '#fff' : 'var(--ink)', border: a.active ? 'none' : '1px solid var(--line)' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: a.active ? 'rgba(201,162,75,.2)' : 'var(--bg-sand)', color: a.active ? '#C9A24B' : 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}><II size={16}/></div>
              <div style={{ fontSize: 12, marginTop: 8, fontWeight: 500 }}>{a.l}</div>
              {a.active && <div style={{ fontSize: 10, color: '#38BDF8', marginTop: 2 }}>Online</div>}
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 14 }}>
        <div className="card card-pad-lg" style={{ minHeight: 420 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'linear-gradient(135deg, #071A2D, #00A878)', color: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.ai size={18}/></div>
            <div>
              <div className="display" style={{ fontSize: 16, fontWeight: 600 }}>AgroAI Ejecutivo</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>Conectado a 9 lotes, 128 inversores, 3 feedlots</div>
            </div>
          </div>
          <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="ai-msg ai">
              ¡Hola Andrés! Detecté 3 decisiones clave para hoy:
              <ul style={{ paddingLeft: 18, marginTop: 8, lineHeight: 1.7 }}>
                <li><strong>Aprobar liquidación BYC-005</strong> — 33 inversores esperando distribución (USD 309k netos).</li>
                <li><strong>Revisar nutrición BYC-003</strong> — atraso de 6 días vs curva objetivo en corral C-12.</li>
                <li><strong>Recalcular margen oportunidades en fondeo</strong> — suba 11 % maíz.</li>
              </ul>
              <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
                <button className="btn btn-secondary btn-sm">Ir al Centro de Decisiones</button>
                <button className="btn btn-secondary btn-sm">Simular impacto</button>
              </div>
            </div>
          </div>
          <div style={{ marginTop: 20, display: 'flex', gap: 8 }}>
            <input className="input" placeholder='Preguntá algo… ej. "¿qué lote tiene mejor conversión?"' />
            <button className="btn btn-primary"><Icon.send size={14}/></button>
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
            {['¿Lotes en riesgo?', '+15 % maíz · simular', 'Comparar 001 vs 003', 'Generar reporte inversores'].map(s => (
              <button key={s} className="btn btn-secondary btn-sm">{s}</button>
            ))}
          </div>
        </div>

        <div className="card card-pad">
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Capacidades del agente</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 14 }}>Acciones disponibles en lenguaje natural</div>
          {[
            'Consulta de estado general',
            'Detección de lotes en riesgo',
            'Predicción de rentabilidad 30/60/90/180 días',
            'Simulación de escenarios pesimista/base/optimista',
            'Análisis de sensibilidad (maíz, carne, FX)',
            'Comparación entre lotes',
            'Detección de anomalías sanitarias',
            'Generación de informes para inversores',
            'Priorización de decisiones operativas',
            'Recomendaciones de mejora de margen',
          ].map((c, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 0', borderBottom: i < 9 ? '1px solid var(--line-soft)' : 'none', fontSize: 12.5 }}>
              <Icon.check size={12} /> {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { App, AICommandPage });

// Mount
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
