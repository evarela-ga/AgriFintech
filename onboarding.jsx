// Onboarding system — Welcome, Product Tour, Checklist, Learning Center, Glossary.
// Self-contained: all components + role-specific tour step data live here.

// ============== TOUR DATA ==============
const TOURS = {
  admin: {
    title: 'Administrador General',
    intro: 'Vas a recorrer el centro de comando ejecutivo. Aprenderás a leer KPIs, usar AgroAI, gestionar lotes y aprobar decisiones críticas.',
    color: '#F5A524',
    steps: [
      { view: 'admin-dashboard', title: 'Bienvenido al Centro de Comando', body: 'Desde acá monitoreás capital administrado, lotes activos, animales, rentabilidad, riesgos y alertas operativas en tiempo real.', highlight: 'KPIs principales' },
      { view: 'admin-dashboard', title: 'KPIs clave del negocio', body: 'Capital administrado, rentabilidad proyectada vs real, margen operativo, ADG promedio, FCR, mortandad y ocupación. Cada métrica tiene su tendencia y su variación.', highlight: 'Strip de métricas' },
      { view: 'admin-dashboard', title: 'Gráficos ejecutivos', body: 'Visualizá evolución de capital, rentabilidad por lote, curva de engorde, flujo de fondos, distribución de inversores y mapa de feedlots.', highlight: 'Sección de gráficos' },
      { view: 'admin-decisions', title: 'Centro de Decisiones', body: 'Acá AgroAI prioriza las decisiones críticas con impacto cuantificado: oportunidades, riesgos, comunicación, liquidez. Cada recomendación trae acción sugerida.', highlight: 'Tarjetas de decisión' },
      { view: 'admin-ai', title: 'AgroAI Command Center', body: 'Consultá en lenguaje natural: "¿Qué lotes están en riesgo?", "Simulá +15% en maíz", "Generá informe para inversores". 10 agentes especializados.', highlight: 'Panel de IA' },
      { view: 'admin-lotes', title: 'Gestión de lotes ganaderos', body: 'Creás, editás y monitoreás cada lote: cabezas, feedlot, fondeo, peso, ADG, FCR, rentabilidad proyectada y riesgo.', highlight: 'Grid de lotes' },
      { view: 'admin-tokenization', title: 'Tokenización', body: 'Cada lote se fracciona en tokens BYC. Acá ves contratos, blockchain simulada, tokens emitidos/vendidos/disponibles, NAV y transacciones recientes.', highlight: 'Tabla de tokens' },
      { view: 'admin-passport', title: 'Pasaporte Digital del Lote', body: 'Trazabilidad blockchain completa: cada evento del ciclo queda firmado criptográficamente. Desde la compra hasta la liquidación.', highlight: 'Timeline' },
      { view: 'admin-investors', title: 'Cartera de inversores', body: 'Perfil, KYC, segmento (pequeño/mediano/grande/institucional), capital invertido, rentabilidad acumulada y participación por lote.', highlight: 'Tabla de inversores' },
      { view: 'admin-liquidations', title: 'Liquidaciones', body: 'Distribución proporcional al cierre del ciclo: capital devuelto, ganancia, comisiones, impuestos y monto neto a inversores.', highlight: 'Liquidación detallada' },
      { view: 'admin-reports', title: 'Reportes ejecutivos', body: 'Generá reportes para inversores, directorio, auditoría o reguladores. PDF + Excel.', highlight: 'Plantillas' },
      { view: 'admin-dashboard', title: 'Listo · empezá por una decisión', body: 'Ya conocés las áreas clave. Te recomendamos empezar revisando el Centro de Decisiones y aprobar la próxima liquidación pendiente.', final: true },
    ],
  },
  investor: {
    title: 'Inversor',
    intro: 'Vas a aprender a invertir en ciclos de engorde bovino con trazabilidad y respaldo profesional. Tu objetivo: tomar decisiones informadas.',
    color: '#00C896',
    steps: [
      { view: 'inv-dashboard', title: 'Bienvenido a tu cartera ganadera', body: 'Acá ves capital invertido, valor actual, rendimiento proyectado, lotes activos, tokens BYC y próxima liquidación. Toda tu actividad en un solo lugar.', highlight: 'Hero del portfolio' },
      { view: 'inv-dashboard', title: 'BeefYield Club · tu nivel', body: 'Sos Inversor Ganadero (nivel 3). Completá misiones educativas y de seguimiento para subir a Socio Productivo y desbloquear beneficios.', highlight: 'Chip de nivel' },
      { view: 'inv-dashboard', title: 'Mis inversiones', body: 'Cada lote en tu cartera muestra capital, valor actual, progreso del ciclo, ETA de liquidación y rentabilidad proyectada. Click para ver el pasaporte digital.', highlight: 'Lista de lotes' },
      { view: 'inv-opportunities', title: 'Oportunidades de inversión', body: 'Lotes abiertos a inversión. Cada card muestra plazo, riesgo, rentabilidad objetivo, monto, progreso de fondeo y ticket mínimo.', highlight: 'Marketplace' },
      { view: 'inv-simulator', title: 'Simulador de inversión', body: 'Antes de invertir, simulá escenarios. Ajustá monto, plazo, perfil de riesgo, precio carne y costo alimento. Vas a ver retornos conservador / base / optimista.', highlight: 'Inputs y resultado' },
      { view: 'inv-traceability', title: 'Pasaporte Digital del Lote', body: 'Trazabilidad evento por evento: compra del animal, ingreso al feedlot, pesadas, sanidad, terminación, faena y liquidación. Cada uno con hash blockchain.', highlight: 'Timeline trazabilidad' },
      { view: 'inv-club', title: 'Investor Hub · misiones y beneficios', body: 'Tu camino como inversor: misiones educativas, insignias, beneficios reales, ciclo productivo y ruta AgroFinanciera. Gamificación responsable.', highlight: 'Tabs del Hub' },
      { view: 'inv-liquidations', title: 'Liquidaciones', body: 'Cuando un lote cierra, recibís capital + ganancia neta de comisiones e impuestos. Acá ves historial y próximos cobros con comprobantes.', highlight: 'Historial' },
      { view: 'inv-reports', title: 'Reportes mensuales', body: 'Cada mes recibís un reporte con resumen ejecutivo, evolución por lote, comentario del operador y análisis de AgroAI Coach.', highlight: 'Reporte de muestra' },
      { view: 'inv-ai', title: 'Mi Asesor AgroAI', body: 'Preguntale: "¿Cómo está mi inversión?", "Compará BYC-001 vs BYC-003", "Conviene reinvertir?". Te explica en lenguaje claro, sin tecnicismos.', highlight: 'AgroAI Coach' },
      { view: 'inv-dashboard', title: 'Listo · empezá responsablemente', body: 'Te recomendamos abrir el simulador antes de tu primera inversión y revisar los riesgos del lote elegido. Sumás +60 AgroPoints por completar este tour.', final: true },
    ],
  },
  operator: {
    title: 'Operador',
    intro: 'Vas a aprender a operar el feedlot desde la plataforma. Tu carga diaria alimenta la trazabilidad y los reportes para inversores.',
    color: '#38BDF8',
    steps: [
      { view: 'op-dashboard', title: 'Tu panel diario', body: 'Tareas del día, animales asignados, controles sanitarios, pesadas, alimentación e incidencias. Todo lo que necesitás para tu turno.', highlight: 'Dashboard' },
      { view: 'op-dashboard', title: 'Tareas del día', body: 'Cada tarea tiene horario, prioridad y estado. Marcala como completada cuando termines. AgroAI te ayuda a priorizar.', highlight: 'Lista de tareas' },
      { view: 'op-dashboard', title: 'Animales con observación', body: 'Casos detectados por sensores: caída de consumo, temperatura elevada, movilidad reducida. Atendelos antes del control veterinario.', highlight: 'Panel sanitario' },
      { view: 'op-dashboard', title: 'Estado por corral', body: 'Cada corral muestra cabezas, ADG, FCR y alertas. Los corrales con incidencias se destacan en ámbar.', highlight: 'Grid corrales' },
      { view: 'op-dashboard', title: 'Registrar una pesada', body: 'Las pesadas alimentan la curva de engorde, los KPIs del lote y la trazabilidad. Cargá peso individual o por corral.', highlight: 'Botón "Registrar pesada"' },
      { view: 'op-dashboard', title: 'AgroAI Operativo', body: 'Consultá: "¿Qué animales requieren atención hoy?", "Generame resumen del día", "Priorizá mis tareas". Recomendaciones operativas en tiempo real.', highlight: 'Panel AI lateral' },
      { view: 'op-dashboard', title: 'Listo · tu primer turno', body: 'Cada pesada, control sanitario y observación que cargás se traduce en confianza para los inversores y mejor performance del lote.', final: true },
    ],
  },
  maintenance: {
    title: 'Mantenimiento',
    intro: 'Vas a aprender a gestionar infraestructura, sensores y órdenes de trabajo. Tu objetivo: prevenir riesgos operativos.',
    color: '#F5A524',
    steps: [
      { view: 'mt-dashboard', title: 'Dashboard de mantenimiento', body: 'Estado general de infraestructura, órdenes abiertas, tareas vencidas, equipos críticos y disponibilidad. MTBF y métricas de confiabilidad.', highlight: 'KPIs' },
      { view: 'mt-dashboard', title: 'Órdenes de trabajo', body: 'Gestionás OTs preventivas y correctivas, responsables, prioridades, fechas y estados. Las OTs vencidas se destacan en rojo.', highlight: 'Tabla de OTs' },
      { view: 'mt-dashboard', title: 'Crear una OT', body: 'Indicás problema, ubicación, prioridad, equipo afectado, impacto sobre lotes activos y responsable. AgroAI sugiere prioridad según impacto productivo.', highlight: 'Botón Nueva OT' },
      { view: 'mt-dashboard', title: 'Salud por área', body: 'Score 0–100 por área: bebederos, comederos, alambrados, balanzas, sensores. Lo amarillo requiere atención preventiva.', highlight: 'Panel salud' },
      { view: 'mt-dashboard', title: 'Mantenimiento preventivo', body: 'Programá revisiones recurrentes. Reduce fallas, evita pérdidas operativas y protege la trazabilidad.', highlight: 'Calendario preventivo' },
      { view: 'mt-dashboard', title: 'AgroAI Mantenimiento', body: 'Consultá: "¿Qué preventivos vencen?", "Priorizá las órdenes por impacto productivo", "Detectá patrones de fallas".', highlight: 'Panel AI' },
      { view: 'mt-dashboard', title: 'Listo · cuidá la operación', body: 'Cada acción preventiva reduce riesgo sanitario, productivo y de exportación. Sos clave para el ecosistema.', final: true },
    ],
  },
  vet: {
    title: 'Veterinario',
    intro: 'Vas a aprender a gestionar la salud sanitaria del feedlot: animales, tratamientos, vacunación, bienestar y bioseguridad.',
    color: '#00C896',
    steps: [
      { view: 'vet-dashboard', title: 'Centro Sanitario', body: '1.250 animales monitoreados. Índice sanitario 91/100, bienestar 88/100, mortalidad 0,7%. Acá detectás brotes, priorizás clínica y alimentás la trazabilidad.', highlight: 'KPIs principales' },
      { view: 'vet-animals', title: 'Animales en seguimiento', body: 'Listado individual con estado clínico, diagnóstico, tratamiento activo, próximo control y riesgo. Filtrá por estado: sano, observación, tratamiento, aislado, crítico.', highlight: 'Tabla' },
      { view: 'vet-animal', title: 'Ficha sanitaria del animal', body: 'Trazabilidad blockchain individual: historial sanitario, evolución de peso, tratamientos, carencias, evidencias. Cada evento firmado.', highlight: 'Timeline' },
      { view: 'vet-controls', title: 'Controles sanitarios', body: 'Programá controles individuales o grupales: rutinarios, post-tratamiento, ingreso, alerta. Asigná veterinario + operador.', highlight: 'Lista de controles' },
      { view: 'vet-treatments', title: 'Tratamientos', body: 'Protocolos activos con medicamento, dosis, vía, frecuencia y período de carencia. Animales no aptos para faena resaltados.', highlight: 'Tabla de protocolos' },
      { view: 'vet-vaccination', title: 'Vacunación', body: 'Cobertura por lote, próximas dosis, certificados SENASA. 96% cobertura general · alertas de vencimiento.', highlight: 'Cobertura por lote' },
      { view: 'vet-welfare', title: 'Bienestar animal', body: 'Score 88/100 con 13 indicadores: agua, alimento, espacio, sombra, lesiones, estrés. Reportable para certificación de exportación.', highlight: 'Auditoría' },
      { view: 'vet-biosec', title: 'Bioseguridad', body: 'Protocolos de ingreso, higiene, aislamiento, manejo de residuos y stock crítico. Prevención de brotes.', highlight: 'Checklist' },
      { view: 'vet-ai', title: 'AgroAI Vet', body: 'Detección de patrones, priorización clínica diaria, predicción de brotes, generación de reportes para inversor/admin/auditoría.', highlight: 'Recomendaciones' },
      { view: 'vet-dashboard', title: 'Listo · cuidás el activo vivo', body: 'Cada control, tratamiento y registro alimenta la trazabilidad, reduce riesgo y construye confianza para inversores y exportación.', final: true },
    ],
  },
};

const CHECKLISTS = {
  admin: [
    { id: 'profile', title: 'Completá tu perfil de administrador', time: '3 min', view: 'admin-config' },
    { id: 'tour', title: 'Completá el recorrido guiado', time: '4 min', view: '__tour' },
    { id: 'dashboard', title: 'Revisá el dashboard ejecutivo', time: '2 min', view: 'admin-dashboard' },
    { id: 'decisions', title: 'Aprobá una decisión del Centro', time: '2 min', view: 'admin-decisions' },
    { id: 'lote', title: 'Explorá un lote en detalle', time: '3 min', view: 'admin-passport' },
    { id: 'ai', title: 'Hacele 1 pregunta a AgroAI', time: '1 min', view: 'admin-ai' },
    { id: 'report', title: 'Generá tu primer reporte', time: '2 min', view: 'admin-reports' },
  ],
  investor: [
    { id: 'profile', title: 'Completá tu perfil', time: '3 min', view: 'inv-profile' },
    { id: 'kyc', title: 'Verificación KYC (ya aprobada)', time: '0 min', view: 'inv-profile', done: true },
    { id: 'tour', title: 'Hacé el recorrido guiado', time: '5 min', view: '__tour' },
    { id: 'simulator', title: 'Probá el simulador', time: '3 min', view: 'inv-simulator' },
    { id: 'opportunity', title: 'Explorá una oportunidad', time: '4 min', view: 'inv-opportunities' },
    { id: 'passport', title: 'Revisá el pasaporte digital de un lote', time: '3 min', view: 'inv-traceability' },
    { id: 'ai', title: 'Hablá con AgroAI Coach', time: '2 min', view: 'inv-ai' },
    { id: 'club', title: 'Visitá el BeefYield Club', time: '3 min', view: 'inv-club' },
  ],
  operator: [
    { id: 'profile', title: 'Completá tu perfil', time: '2 min', view: 'op-dashboard' },
    { id: 'tour', title: 'Hacé el recorrido operativo', time: '3 min', view: '__tour' },
    { id: 'tasks', title: 'Revisá tus tareas del día', time: '2 min', view: 'op-tasks' },
    { id: 'pesada', title: 'Registrá una pesada de prueba', time: '2 min', view: 'op-pesadas' },
    { id: 'incident', title: 'Reportá una incidencia (simulada)', time: '2 min', view: 'op-incidents' },
    { id: 'ai', title: 'Consultá al agente operativo', time: '1 min', view: 'op-ai' },
  ],
  maintenance: [
    { id: 'profile', title: 'Completá tu perfil', time: '2 min', view: 'mt-dashboard' },
    { id: 'tour', title: 'Hacé el recorrido de mantenimiento', time: '3 min', view: '__tour' },
    { id: 'ot', title: 'Creá una orden de trabajo', time: '3 min', view: 'mt-orders' },
    { id: 'sensors', title: 'Revisá el estado de sensores', time: '2 min', view: 'mt-sensors' },
    { id: 'preventive', title: 'Programá un mantenimiento preventivo', time: '2 min', view: 'mt-preventive' },
    { id: 'ai', title: 'Consultá al agente de mantenimiento', time: '1 min', view: 'mt-ai' },
  ],
  vet: [
    { id: 'profile', title: 'Completá tu perfil veterinario', time: '2 min', view: 'vet-dashboard' },
    { id: 'tour', title: 'Hacé el recorrido sanitario', time: '4 min', view: '__tour' },
    { id: 'control', title: 'Registrá un control sanitario', time: '3 min', view: 'vet-controls' },
    { id: 'animal', title: 'Abrí la ficha de un animal', time: '2 min', view: 'vet-animals' },
    { id: 'tx', title: 'Revisá tratamientos activos y carencias', time: '2 min', view: 'vet-treatments' },
    { id: 'welfare', title: 'Hacé una auditoría de bienestar animal', time: '3 min', view: 'vet-welfare' },
    { id: 'biosec', title: 'Revisá protocolos de bioseguridad', time: '3 min', view: 'vet-biosec' },
    { id: 'ai', title: 'Consultá a AgroAI Vet', time: '1 min', view: 'vet-ai' },
  ],
};

const GLOSSARY = [
  { term: 'RWA', def: 'Real World Asset. Activo del mundo real (hacienda, en este caso) representado digitalmente.' },
  { term: 'Tokenización', def: 'Proceso de fraccionar un activo en unidades digitales transferibles respaldadas por un contrato.' },
  { term: 'Lote ganadero', def: 'Conjunto de animales agrupados bajo un mismo ciclo productivo, feedlot y plan de manejo.' },
  { term: 'Feedlot', def: 'Establecimiento de engorde intensivo a corral, con nutrición controlada y sanidad profesional.' },
  { term: 'Rentabilidad proyectada', def: 'Estimación de retorno al cierre del ciclo según supuestos de precio, costos y conversión. No está garantizada.' },
  { term: 'Rentabilidad real', def: 'Retorno efectivo medido al final del ciclo, una vez liquidada la operación.' },
  { term: 'ADG', def: 'Average Daily Gain · ganancia diaria de peso por animal. Objetivo típico: 1,4–1,6 kg/día.' },
  { term: 'FCR', def: 'Feed Conversion Ratio · kg de alimento necesarios para producir 1 kg de carne. Cuanto menor, mejor.' },
  { term: 'Pasaporte digital', def: 'Registro inmutable de todos los eventos del ciclo de un lote, firmado criptográficamente.' },
  { term: 'Liquidación', def: 'Distribución del resultado del ciclo a inversores: capital devuelto + ganancia neta de comisiones e impuestos.' },
  { term: 'Smart contract', def: 'Programa autoejecutable en blockchain que custodia el activo tokenizado y define reglas de distribución.' },
  { term: 'KYC', def: 'Know Your Customer · verificación de identidad obligatoria antes de invertir.' },
  { term: 'Escenario conservador', def: 'Proyección bajo condiciones adversas: precios desfavorables, costos altos, ADG inferior.' },
  { term: 'Escenario base', def: 'Proyección bajo condiciones actuales sostenidas. Caso central.' },
  { term: 'Escenario optimista', def: 'Proyección bajo condiciones favorables: precios al alza, costos bajos, ADG superior.' },
  { term: 'Mortandad', def: 'Porcentaje de animales perdidos durante el ciclo. Objetivo: <1%.' },
  { term: 'NAV', def: 'Net Asset Value · valor liquidativo del token, ajustado por evolución del activo subyacente.' },
  { term: 'AgroPoints', def: 'Puntos del BeefYield Club por comportamiento responsable: educación, simulación, seguimiento, diversificación.' },
];

// ============== WELCOME SCREEN ==============
function WelcomeScreen({ role, onStart, onSkip, onDemo }) {
  const tour = TOURS[role];
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(7,26,45,.65)',
      backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div className="fade-in" style={{
        background: '#fff', borderRadius: 20, maxWidth: 760, width: '100%',
        boxShadow: 'var(--shadow-lg)',
        overflow: 'hidden',
        display: 'grid', gridTemplateColumns: '0.9fr 1.1fr',
      }}>
        <div style={{
          padding: 36,
          background: 'var(--grad-hero)',
          color: '#fff',
          position: 'relative', overflow: 'hidden',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at top right, rgba(56,189,248,.22), transparent 50%), radial-gradient(ellipse at bottom left, rgba(0,200,150,.18), transparent 50%)' }} />
          <div style={{ position: 'relative' }}>
            <Logo light />
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.18em', color: '#38BDF8', fontWeight: 600 }}>AgriFintech · RWA</div>
            <div className="display" style={{ fontSize: 30, fontWeight: 700, marginTop: 10, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
              Bienvenido a <span style={{ color: '#7CDDB6' }}>BeefYield Capital</span>
            </div>
            <div style={{ fontSize: 13.5, color: '#CFE2F1', marginTop: 12, lineHeight: 1.55 }}>
              Tu plataforma para gestionar, operar y monitorear activos ganaderos tokenizados con trazabilidad, inteligencia artificial y reportes financieros en tiempo real.
            </div>
          </div>
        </div>

        <div style={{ padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <span className="badge badge-cyan" style={{ marginBottom: 12 }}><span className="dot"/> Rol activo · {tour.title}</span>
            <div className="display" style={{ fontSize: 22, fontWeight: 600, marginTop: 8 }}>Te guiamos paso a paso</div>
            <div style={{ fontSize: 13.5, color: 'var(--ink-3)', marginTop: 8, lineHeight: 1.55 }}>{tour.intro}</div>
            <div style={{ marginTop: 18, padding: 14, background: 'var(--bg-sand)', borderRadius: 10, fontSize: 12.5, color: 'var(--ink-2)' }}>
              <strong>Recorrido guiado</strong> · {tour.steps.length} pasos · ~ {Math.ceil(tour.steps.length * 0.7)} min<br />
              <span style={{ color: 'var(--ink-3)' }}>Aprenderás KPIs, agentes IA, módulos clave y flujos críticos.</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 20 }}>
            <button className="btn btn-primary btn-lg" onClick={onStart}>Comenzar recorrido <Icon.arrowRight size={14}/></button>
            <button className="btn btn-secondary" onClick={onDemo}>Ver demo rápida</button>
            <button className="btn btn-ghost" onClick={onSkip}>Explorar por mi cuenta</button>
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 14, textAlign: 'center' }}>
            Podés retomar el recorrido cuando quieras desde el Centro de Aprendizaje.
          </div>
        </div>
      </div>
    </div>
  );
}

// ============== PRODUCT TOUR (overlay + tooltip) ==============
function ProductTour({ role, stepIndex, onNext, onPrev, onClose, onJump, onComplete }) {
  const tour = TOURS[role];
  const total = tour.steps.length;
  const step = tour.steps[stepIndex];
  const pct = ((stepIndex + 1) / total) * 100;
  if (!step) return null;

  // Auto-navigate when step changes
  useEffect(() => {
    if (step.view) onJump(step.view);
  }, [stepIndex]);

  return (
    <>
      <div style={{
        position: 'fixed', inset: 0, zIndex: 190,
        background: 'rgba(7,26,45,.40)',
        backdropFilter: 'blur(2px)', WebkitBackdropFilter: 'blur(2px)',
        pointerEvents: 'auto',
      }} onClick={onClose} />

      <div className="fade-in" style={{
        position: 'fixed', zIndex: 195,
        bottom: 32, right: 32,
        width: 420, maxWidth: 'calc(100vw - 64px)',
        background: '#fff', borderRadius: 16,
        border: '1px solid var(--line)',
        boxShadow: 'var(--shadow-lg)',
        overflow: 'hidden',
      }}>
        {/* progress strip */}
        <div style={{ height: 4, background: 'var(--bg-muted)' }}>
          <div style={{ height: '100%', width: `${pct}%`, background: 'var(--grad-emerald-cyan)', transition: 'width .3s' }} />
        </div>

        <div style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="badge badge-cyan"><Icon.sparkle size={11}/> Tour · {tour.title}</span>
              <span style={{ fontSize: 11, color: 'var(--ink-4)' }}>Paso {stepIndex+1} de {total}</span>
            </div>
            <button onClick={onClose} className="btn-ghost" style={{ padding: 6, borderRadius: 8, color: 'var(--ink-3)' }}><Icon.x size={14}/></button>
          </div>

          <div className="display" style={{ fontSize: 17, fontWeight: 600, marginTop: 12, letterSpacing: '-0.01em' }}>{step.title}</div>
          <div style={{ fontSize: 13.5, color: 'var(--ink-3)', marginTop: 8, lineHeight: 1.6 }}>{step.body}</div>

          {step.highlight && (
            <div style={{ marginTop: 12, padding: 10, background: 'var(--bg-sand)', borderRadius: 8, fontSize: 11.5, color: 'var(--ink-2)' }}>
              <Icon.eye size={11}/> Mirá: <strong>{step.highlight}</strong>
            </div>
          )}

          {step.final && (
            <div style={{ marginTop: 14, padding: 14, background: 'var(--green-50)', border: '1px solid #B7E8D6', borderRadius: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon.award size={16}/> <strong style={{ fontSize: 13 }}>¡Recorrido completado!</strong>
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4 }}>Insignia desbloqueada: <strong>{role === 'admin' ? 'Administrador preparado' : role === 'investor' ? 'Inversor informado' : role === 'operator' ? 'Operador certificado' : 'Mantenimiento activo'}</strong></div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
            <button className="btn btn-ghost btn-sm" onClick={onClose}>Omitir</button>
            <div style={{ display: 'flex', gap: 8 }}>
              {stepIndex > 0 && <button className="btn btn-secondary btn-sm" onClick={onPrev}>Anterior</button>}
              {!step.final ? (
                <button className="btn btn-primary btn-sm" onClick={onNext}>Siguiente <Icon.arrowRight size={11}/></button>
              ) : (
                <button className="btn btn-primary btn-sm" onClick={onComplete}>Finalizar <Icon.check size={12}/></button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ============== CHECKLIST DOCK ==============
function ChecklistDock({ role, completed, onToggle, onItem, onStartTour, hidden, onDismiss }) {
  const [open, setOpen] = useState(false);
  const list = CHECKLISTS[role] || [];
  const totalItems = list.length;
  const doneCount = list.filter(it => completed.includes(it.id) || it.done).length;
  const pct = (doneCount / totalItems) * 100;

  if (hidden) return null;

  return (
    <>
      {!open && (
        <button onClick={() => setOpen(true)} style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 80,
          background: 'var(--grad-primary)',
          color: '#fff',
          border: 'none', borderRadius: 999,
          padding: '14px 20px',
          display: 'flex', alignItems: 'center', gap: 10,
          fontSize: 13, fontWeight: 600,
          boxShadow: '0 10px 28px -8px rgba(0,168,120,.55)',
          cursor: 'pointer',
        }}>
          <Icon.sparkle size={14}/>
          Onboarding · {doneCount}/{totalItems}
          <div style={{ width: 30, height: 4, background: 'rgba(255,255,255,.25)', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ width: `${pct}%`, height: '100%', background: '#fff' }} />
          </div>
        </button>
      )}

      {open && (
        <div className="fade-in" style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 80,
          width: 360, maxWidth: 'calc(100vw - 48px)',
          background: '#fff', borderRadius: 16,
          border: '1px solid var(--line)',
          boxShadow: 'var(--shadow-lg)',
          overflow: 'hidden',
        }}>
          <div style={{ padding: '16px 18px', background: 'var(--grad-primary)', color: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Configurá tu espacio</div>
                <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,.8)' }}>Lleva ~ 12 min completarlo</div>
              </div>
              <button onClick={() => setOpen(false)} className="btn-ghost" style={{ color: '#fff', padding: 6 }}><Icon.x size={14}/></button>
            </div>
            <div style={{ marginTop: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'rgba(255,255,255,.85)', marginBottom: 6 }}>
                <span>{doneCount} de {totalItems} completadas</span>
                <span className="mono">{Math.round(pct)}%</span>
              </div>
              <div style={{ height: 6, background: 'rgba(255,255,255,.20)', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{ width: `${pct}%`, height: '100%', background: '#fff', borderRadius: 999, transition: 'width .3s' }} />
              </div>
            </div>
          </div>

          <div style={{ maxHeight: 380, overflowY: 'auto', padding: '8px 0' }}>
            {list.map(it => {
              const isDone = completed.includes(it.id) || it.done;
              return (
                <div key={it.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 18px', borderBottom: '1px solid var(--line-soft)' }}>
                  <button onClick={() => onToggle(it.id)} style={{
                    width: 20, height: 20, borderRadius: 999,
                    background: isDone ? 'var(--green-700)' : 'transparent',
                    border: isDone ? 'none' : '1.5px solid var(--line)',
                    color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>{isDone && <Icon.check size={11}/>}</button>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 500, textDecoration: isDone ? 'line-through' : 'none', color: isDone ? 'var(--ink-4)' : 'var(--ink-2)' }}>{it.title}</div>
                    <div style={{ fontSize: 10.5, color: 'var(--ink-4)', marginTop: 2 }}>⏱ {it.time}</div>
                  </div>
                  {!isDone && (
                    <button className="btn btn-ghost btn-sm" onClick={() => it.view === '__tour' ? onStartTour() : onItem(it.view, it.id)}>
                      Ir <Icon.arrowRight size={11}/>
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ padding: 14, borderTop: '1px solid var(--line)', background: 'var(--bg-sand)' }}>
            <button className="btn btn-secondary btn-sm" style={{ width: '100%' }} onClick={onStartTour}>
              <Icon.play size={11}/> Iniciar recorrido guiado
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// ============== LEARNING CENTER ==============
function LearningCenter({ role, onStartTour, onJump }) {
  const [tab, setTab] = useState('overview');
  const tabs = [
    { id: 'overview', label: 'Inicio' },
    { id: 'tutorials', label: 'Tutoriales por rol' },
    { id: 'glossary', label: 'Glosario' },
    { id: 'faq', label: 'Preguntas frecuentes' },
    { id: 'progress', label: 'Mi progreso' },
  ];

  return (
    <div>
      <SectionHeader
        eyebrow="Academia AgroFintech"
        title="Centro de Aprendizaje"
        sub="Aprendé a usar la plataforma a tu ritmo. Tutoriales por rol, glosario, microlearning y soporte AgroAI."
        actions={
          <>
            <button className="btn btn-secondary" onClick={onStartTour}><Icon.play size={14}/> Reiniciar recorrido</button>
            <button className="btn btn-dark"><Icon.ai size={14}/> Preguntar a AgroAI</button>
          </>
        }
      />

      <div style={{ display: 'flex', gap: 4, marginBottom: 18, borderBottom: '1px solid var(--line)', overflowX: 'auto' }} className="no-scrollbar">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            padding: '12px 16px', fontSize: 13,
            color: tab === t.id ? 'var(--ink)' : 'var(--ink-3)',
            fontWeight: tab === t.id ? 600 : 500,
            borderBottom: tab === t.id ? '2px solid var(--green-700)' : '2px solid transparent',
            whiteSpace: 'nowrap',
          }}>{t.label}</button>
        ))}
      </div>

      {tab === 'overview' && <LCOverview role={role} onStartTour={onStartTour} setTab={setTab} />}
      {tab === 'tutorials' && <LCTutorials onJump={onJump} />}
      {tab === 'glossary' && <LCGlossary />}
      {tab === 'faq' && <LCFAQ />}
      {tab === 'progress' && <LCProgress role={role} onStartTour={onStartTour} />}
    </div>
  );
}

function LCOverview({ role, onStartTour, setTab }) {
  const tour = TOURS[role];
  const capsules = [
    { icon: 'lote', title: '¿Qué es un lote ganadero tokenizado?', t: '90s' },
    { icon: 'trend', title: '¿Qué significa rentabilidad proyectada?', t: '60s' },
    { icon: 'flame', title: '¿Qué es la conversión alimenticia?', t: '60s' },
    { icon: 'dollar', title: '¿Cómo se calcula una liquidación?', t: '90s' },
    { icon: 'hash', title: '¿Qué es el pasaporte digital del lote?', t: '60s' },
    { icon: 'alert', title: '¿Qué riesgos tiene una inversión ganadera?', t: '90s' },
    { icon: 'ai', title: '¿Qué hace AgroAI?', t: '60s' },
    { icon: 'dashboard', title: '¿Cómo interpretar tu dashboard?', t: '90s' },
  ];

  return (
    <div>
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 18 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr' }}>
          <div style={{ padding: 28, background: 'var(--grad-hero)', color: '#fff', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at top right, rgba(56,189,248,.18), transparent 50%)' }}/>
            <div style={{ position: 'relative' }}>
              <span className="badge badge-cyan" style={{ background: 'rgba(56,189,248,.18)', color: '#7DD3FC', border: '1px solid rgba(56,189,248,.30)' }}><span className="dot"/> Recorrido recomendado</span>
              <div className="display" style={{ fontSize: 26, fontWeight: 600, marginTop: 12, letterSpacing: '-0.02em' }}>Tour guiado · {tour.title}</div>
              <div style={{ fontSize: 13, color: '#CFE2F1', marginTop: 6, lineHeight: 1.55 }}>{tour.intro}</div>
              <div style={{ display: 'flex', gap: 16, marginTop: 16, fontSize: 12, color: '#7CDDB6' }}>
                <span>📋 {tour.steps.length} pasos</span>
                <span>⏱ ~ {Math.ceil(tour.steps.length * 0.7)} min</span>
                <span><Icon.award size={12}/> Insignia incluida</span>
              </div>
              <button className="btn btn-gold" style={{ marginTop: 18 }} onClick={onStartTour}><Icon.play size={12}/> Iniciar tour</button>
            </div>
          </div>
          <div style={{ padding: 28 }}>
            <div className="h-eyebrow">Materiales para tu rol</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
              <Tile icon="dashboard" title="Cómo interpretar tu dashboard" sub="6 min · video + guía visual" />
              <Tile icon="ai" title="Usando agentes AgroAI" sub="5 min · prompts y ejemplos" />
              <Tile icon="hash" title="Trazabilidad y pasaporte digital" sub="7 min · video + glosario" />
              <Tile icon="doc" title="Reportes y compliance" sub="4 min · guía operativa" />
            </div>
          </div>
        </div>
      </div>

      <div className="display" style={{ fontSize: 15, fontWeight: 600, marginBottom: 10 }}>Cápsulas educativas · Microlearning</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {capsules.map((c, i) => {
          const II = Icon[c.icon] || Icon.sparkle;
          return (
            <div key={i} className="card card-pad" style={{ cursor: 'pointer' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--cyan-soft)', color: '#0369A1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><II size={16}/></div>
              <div style={{ fontSize: 13, fontWeight: 600, marginTop: 12 }}>{c.title}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 6 }}>📖 Lectura {c.t}</div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 18 }}>
        <div className="card card-pad" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--green-50)', color: 'var(--green-800)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.eye size={20}/></div>
          <div style={{ flex: 1 }}>
            <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Glosario interactivo</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>{GLOSSARY.length} términos clave del modelo de inversión</div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => setTab('glossary')}>Abrir <Icon.arrowRight size={11}/></button>
        </div>
        <div className="card card-pad" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--cyan-soft)', color: '#0369A1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.ai size={20}/></div>
          <div style={{ flex: 1 }}>
            <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>¿Tenés una duda específica?</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>AgroAI responde en lenguaje natural · 10 agentes especializados</div>
          </div>
          <button className="btn btn-dark btn-sm">Preguntar</button>
        </div>
      </div>
    </div>
  );
}

function Tile({ icon, title, sub }) {
  const II = Icon[icon];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 10, borderRadius: 10, background: 'var(--bg-sand)' }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: '#fff', color: 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><II size={14}/></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, fontWeight: 600 }}>{title}</div>
        <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{sub}</div>
      </div>
      <Icon.chevron size={12}/>
    </div>
  );
}

function LCTutorials({ onJump }) {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {Object.entries(TOURS).map(([roleId, t]) => (
          <div key={roleId} className="card card-pad-lg" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--cyan-soft)', color: '#0369A1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.user size={18}/></div>
              <span className="badge badge-gray">{t.steps.length} pasos</span>
            </div>
            <div className="display" style={{ fontSize: 16, fontWeight: 600, marginTop: 14 }}>Tour · {t.title}</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 6, flex: 1 }}>{t.intro}</div>
            <button className="btn btn-secondary btn-sm" style={{ marginTop: 14 }}>Ver pasos</button>
          </div>
        ))}
      </div>

      <div className="display" style={{ fontSize: 15, fontWeight: 600, marginTop: 28, marginBottom: 10 }}>Tutoriales por módulo</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          { t: 'Dashboard ejecutivo', icon: 'dashboard', dur: '8 min' },
          { t: 'Centro de Decisiones', icon: 'sparkle', dur: '6 min' },
          { t: 'Tokenización', icon: 'token', dur: '7 min' },
          { t: 'Pasaporte Digital', icon: 'hash', dur: '6 min' },
          { t: 'Simulador', icon: 'spark', dur: '5 min' },
          { t: 'AgroAI · prompts y agentes', icon: 'ai', dur: '8 min' },
          { t: 'Liquidaciones', icon: 'dollar', dur: '5 min' },
          { t: 'Trazabilidad y blockchain', icon: 'shield', dur: '7 min' },
          { t: 'Reportes y compliance', icon: 'doc', dur: '4 min' },
        ].map((m, i) => {
          const II = Icon[m.icon];
          return (
            <div key={i} className="card card-pad" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--bg-sand)', color: 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><II size={16}/></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{m.t}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>⏱ {m.dur} · video + guía</div>
              </div>
              <button className="btn btn-ghost btn-sm"><Icon.play size={11}/></button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LCGlossary() {
  const [q, setQ] = useState('');
  const filtered = GLOSSARY.filter(g => g.term.toLowerCase().includes(q.toLowerCase()) || g.def.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        <input className="input" placeholder="Buscar término…" value={q} onChange={e => setQ(e.target.value)} style={{ maxWidth: 360 }} />
        <span className="badge badge-gray">{filtered.length} términos</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
        {filtered.map((g, i) => (
          <div key={i} className="card card-pad">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span className="badge badge-cyan">{g.term}</span>
              <Icon.eye size={11} />
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>{g.def}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LCFAQ() {
  const faqs = [
    { q: '¿Qué pasa si no se completa el fondeo de un lote?', a: 'Si el fondeo no alcanza el monto objetivo en el plazo definido, el capital aportado se devuelve íntegramente a cada inversor. No hay penalidad.' },
    { q: '¿Puedo retirar mi inversión antes del cierre del ciclo?', a: 'No directamente. El capital queda comprometido hasta la liquidación. En el futuro habrá un mercado secundario para transferir tokens entre inversores.' },
    { q: '¿Cómo se determina la rentabilidad real?', a: 'Al cierre del ciclo se calcula: ingresos por venta − costos operativos − comisiones − impuestos. La diferencia se distribuye proporcionalmente al inversor.' },
    { q: '¿Qué garantías tiene mi inversión?', a: 'El activo subyacente es hacienda real con caravana y trazabilidad. Hay auditorías operativas, seguros sanitarios y un fiduciario que custodia los derechos económicos. Las proyecciones, sin embargo, no están garantizadas.' },
    { q: '¿Qué pasa con los animales si se enferman?', a: 'El plan sanitario y el seguro cubren contingencias. La mortandad esperada es <1%. Los eventos se documentan en el pasaporte digital.' },
    { q: '¿Cómo funcionan las comisiones?', a: '1,5% anual sobre capital (gestión) + 20% sobre la ganancia distribuible (performance). Ambas se descuentan automáticamente en la liquidación.' },
    { q: '¿Qué documentos voy a recibir?', a: 'Contrato de suscripción, certificado KYC, reportes mensuales, comprobantes de liquidación y certificado digital de participación.' },
    { q: '¿Puedo participar siendo extranjero?', a: 'Sí, con KYC apropiado. La liquidación se hace en USD a tu wallet BYC interna o vía transferencia bancaria.' },
  ];
  return (
    <div style={{ maxWidth: 820 }}>
      {faqs.map((f, i) => (
        <FAQItem key={i} q={f.q} a={f.a} defaultOpen={i === 0} />
      ))}
    </div>
  );
}

function FAQItem({ q, a, defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="card" style={{ marginBottom: 8, padding: '14px 18px', cursor: 'pointer' }} onClick={() => setOpen(!open)}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>{q}</div>
        <Icon.chevronDown size={14} />
      </div>
      {open && <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 10, lineHeight: 1.65 }}>{a}</div>}
    </div>
  );
}

function LCProgress({ role, onStartTour }) {
  const items = CHECKLISTS[role] || [];
  const allDone = items.length;
  const fakeDone = 3;
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 18 }}>
        <KPI label="Onboarding completado" value={`${Math.round(fakeDone/allDone*100)}%`} sub={`${fakeDone} de ${allDone} pasos`} valueColor="var(--green-800)" icon={<Icon.check size={15}/>} />
        <KPI label="Insignias de aprendizaje" value="2/4" sub="Inversor informado · Glosario explorado" icon={<Icon.award size={15}/>} />
        <KPI label="Cápsulas vistas" value="3/8" sub="Microlearning" icon={<Icon.spark size={15}/>} />
        <KPI label="Último recorrido" value={TOURS[role].title} sub="Reanudable en cualquier momento" icon={<Icon.play size={15}/>} valueColor="var(--ink)" />
      </div>

      <div className="card card-pad-lg" style={{ background: 'linear-gradient(140deg, #F8FAFC, #EEF2F7)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--grad-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.award size={24}/></div>
          <div style={{ flex: 1 }}>
            <div className="display" style={{ fontSize: 18, fontWeight: 600 }}>Te falta poco para tu insignia "Inversor Informado"</div>
            <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 4 }}>Completá el recorrido guiado y la cápsula "Riesgos de una inversión ganadera" para desbloquearla.</div>
          </div>
          <button className="btn btn-primary" onClick={onStartTour}>Continuar <Icon.arrowRight size={14}/></button>
        </div>
      </div>
    </div>
  );
}

// ============== GLOSSARY TOOLTIP (inline) ==============
function GlossaryTerm({ term, children }) {
  const def = GLOSSARY.find(g => g.term.toLowerCase() === term.toLowerCase())?.def;
  return (
    <span style={{ position: 'relative', borderBottom: '1px dotted var(--cyan-2)', cursor: 'help' }} title={def}>
      {children || term}
    </span>
  );
}

Object.assign(window, {
  TOURS, CHECKLISTS, GLOSSARY,
  WelcomeScreen, ProductTour, ChecklistDock, LearningCenter, GlossaryTerm,
});
