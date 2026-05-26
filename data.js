// BeefYield Capital — Mock data layer
// All values in AR/USD, realistic for Argentine feedlot operations.

window.MOCK = (function() {
  const lotes = [
    {
      id: 'BYC-001', name: 'Lote Feedlot Angus 001', breed: 'Angus',
      feedlot: 'Feedlot Córdoba Norte', location: 'Córdoba, AR',
      head: 320, status: 'En engorde', stage: 'engorde',
      startDate: '2026-02-14', closeDate: '2026-08-20',
      weightInitial: 240, weightCurrent: 348, weightTarget: 460,
      adg: 1.52, fcr: 6.4, mortality: 0.4,
      budgetUSD: 482000, raisedUSD: 482000, fundingProgress: 100,
      yieldTarget: 19.2, yieldReal: 14.1, risk: 'Moderado',
      tokens: { total: 48200, sold: 48200, priceUSD: 10 },
      destino: 'Exportación UE',
      ai: 'Conversión 8% mejor que promedio. Activo de referencia para próximas emisiones.'
    },
    {
      id: 'BYC-002', name: 'Lote Novillito Exportación 002', breed: 'Hereford',
      feedlot: 'Feedlot Santa Fe Centro', location: 'Santa Fe, AR',
      head: 280, status: 'En fondeo', stage: 'fondeo',
      startDate: '2026-06-01', closeDate: '2026-12-10',
      weightInitial: 210, weightCurrent: 210, weightTarget: 440,
      adg: 0, fcr: 0, mortality: 0,
      budgetUSD: 410000, raisedUSD: 262400, fundingProgress: 64,
      yieldTarget: 21.0, yieldReal: 0, risk: 'Moderado',
      tokens: { total: 41000, sold: 26240, priceUSD: 10 },
      destino: 'Exportación China',
      ai: 'Oportunidad activa. Cierre estimado de fondeo en 18 días.'
    },
    {
      id: 'BYC-003', name: 'Lote Brangus Premium 003', breed: 'Brangus',
      feedlot: 'Feedlot Buenos Aires Oeste', location: 'Buenos Aires, AR',
      head: 410, status: 'En engorde', stage: 'engorde',
      startDate: '2026-01-20', closeDate: '2026-07-30',
      weightInitial: 255, weightCurrent: 392, weightTarget: 470,
      adg: 1.38, fcr: 7.2, mortality: 0.9,
      budgetUSD: 638000, raisedUSD: 638000, fundingProgress: 100,
      yieldTarget: 17.6, yieldReal: 11.8, risk: 'Moderado-alto',
      tokens: { total: 63800, sold: 63800, priceUSD: 10 },
      destino: 'Frigorífico interno',
      ai: 'Atraso de peso de 6 días. Revisar plan nutricional del corral C-12.'
    },
    {
      id: 'BYC-004', name: 'Lote Angus Exportación 004', breed: 'Angus',
      feedlot: 'Feedlot Córdoba Norte', location: 'Córdoba, AR',
      head: 240, status: 'Terminado', stage: 'terminado',
      startDate: '2025-11-10', closeDate: '2026-05-22',
      weightInitial: 245, weightCurrent: 458, weightTarget: 455,
      adg: 1.48, fcr: 6.6, mortality: 0.5,
      budgetUSD: 372000, raisedUSD: 372000, fundingProgress: 100,
      yieldTarget: 18.5, yieldReal: 18.9, risk: 'Bajo',
      tokens: { total: 37200, sold: 37200, priceUSD: 10 },
      destino: 'Exportación Brasil',
      ai: 'Cierre exitoso. Programar liquidación final.'
    },
    {
      id: 'BYC-005', name: 'Lote Hereford 005', breed: 'Hereford',
      feedlot: 'Feedlot Santa Fe Centro', location: 'Santa Fe, AR',
      head: 180, status: 'Liquidación', stage: 'liquidacion',
      startDate: '2025-10-02', closeDate: '2026-04-18',
      weightInitial: 220, weightCurrent: 442, weightTarget: 440,
      adg: 1.55, fcr: 6.2, mortality: 0.3,
      budgetUSD: 268000, raisedUSD: 268000, fundingProgress: 100,
      yieldTarget: 19.0, yieldReal: 20.4, risk: 'Bajo',
      tokens: { total: 26800, sold: 26800, priceUSD: 10 },
      destino: 'Exportación Chile',
      ai: 'Liquidación en curso. Pago a inversores: 4 de junio.'
    },
    {
      id: 'BYC-006', name: 'Lote Angus Mediano 006', breed: 'Angus',
      feedlot: 'Feedlot Buenos Aires Oeste', location: 'Buenos Aires, AR',
      head: 220, status: 'En fondeo', stage: 'fondeo',
      startDate: '2026-06-15', closeDate: '2026-12-22',
      weightInitial: 230, weightCurrent: 230, weightTarget: 450,
      adg: 0, fcr: 0, mortality: 0,
      budgetUSD: 330000, raisedUSD: 89100, fundingProgress: 27,
      yieldTarget: 18.4, yieldReal: 0, risk: 'Moderado',
      tokens: { total: 33000, sold: 8910, priceUSD: 10 },
      destino: 'Mercado interno',
      ai: 'Fondeo inicial. Ticket promedio: USD 4.2k.'
    }
  ];

  const feedlots = [
    { id: 'FL-COR', name: 'Feedlot Córdoba Norte', location: 'Córdoba, AR', capacity: 1800, occupancy: 1485, head: 1485, lotes: 3, status: 'Operativo', infra: 96, sanidad: 98 },
    { id: 'FL-SFE', name: 'Feedlot Santa Fe Centro', location: 'Santa Fe, AR', capacity: 1200, occupancy: 980, head: 980, lotes: 2, status: 'Operativo', infra: 92, sanidad: 94 },
    { id: 'FL-BUE', name: 'Feedlot Buenos Aires Oeste', location: 'Buenos Aires, AR', capacity: 1500, occupancy: 1210, head: 1210, lotes: 2, status: 'Operativo', infra: 88, sanidad: 91 },
  ];

  const inversores = [
    { id: 'I-001', name: 'María Eugenia Sosa', segment: 'Mediano', kyc: 'Aprobado', capital: 48000, yield: 14.2, lotes: 3, status: 'Activo' },
    { id: 'I-002', name: 'Estancia Don Aurelio S.A.', segment: 'Institucional', kyc: 'Aprobado', capital: 320000, yield: 16.8, lotes: 5, status: 'Activo' },
    { id: 'I-003', name: 'Tomás Iglesias', segment: 'Pequeño', kyc: 'Aprobado', capital: 6500, yield: 13.4, lotes: 2, status: 'Activo' },
    { id: 'I-004', name: 'Fideicomiso Pampa Verde', segment: 'Institucional', kyc: 'Aprobado', capital: 410000, yield: 18.1, lotes: 6, status: 'Activo' },
    { id: 'I-005', name: 'Lucía Rinaldi', segment: 'Mediano', kyc: 'Pendiente', capital: 22000, yield: 0, lotes: 1, status: 'Pendiente' },
    { id: 'I-006', name: 'Grupo Inversor Litoral', segment: 'Grande', kyc: 'Aprobado', capital: 168000, yield: 15.6, lotes: 4, status: 'Activo' },
    { id: 'I-007', name: 'Javier Pellegrini', segment: 'Pequeño', kyc: 'Aprobado', capital: 4200, yield: 12.9, lotes: 1, status: 'Activo' },
  ];

  const trazabilidad = [
    { date: '2026-02-14', label: 'Compra y origen', actor: 'Establecimiento El Yacaré', hash: '0x8a2…f1c', status: 'Validado', detail: '320 cabezas. Peso promedio 240 kg.' },
    { date: '2026-02-15', label: 'Transporte', actor: 'Transporte Larrañaga', hash: '0x4b1…d92', status: 'Validado', detail: 'DT-e 184523. 4 camiones.' },
    { date: '2026-02-16', label: 'Ingreso a feedlot', actor: 'Feedlot Córdoba Norte', hash: '0xc81…772', status: 'Validado', detail: 'Asignación corral C-04, C-07, C-08.' },
    { date: '2026-02-17', label: 'Pesada inicial', actor: 'Operador: M. Quiroga', hash: '0x9e2…3aa', status: 'Validado', detail: 'Peso promedio: 240.4 kg. Balanza Tru-Test certificada.' },
    { date: '2026-02-18', label: 'Plan sanitario', actor: 'Vet. Dr. Aguirre', hash: '0xa10…b3e', status: 'Validado', detail: 'Vacunación clostridial + antiparasitario.' },
    { date: '2026-02-20', label: 'Inicio alimentación', actor: 'Sistema TMR', hash: '0xb72…011', status: 'Validado', detail: 'Ración: 62% silaje maíz + 28% concentrado.' },
    { date: '2026-03-15', label: 'Pesada intermedia', actor: 'Operador: M. Quiroga', hash: '0x6d4…85f', status: 'Validado', detail: 'Peso 286 kg. ADG 1.53 kg/día.' },
    { date: '2026-04-12', label: 'Control veterinario', actor: 'Vet. Dr. Aguirre', hash: '0x2c3…9b1', status: 'Validado', detail: 'Estado sanitario: óptimo.' },
    { date: '2026-04-30', label: 'Pesada intermedia', actor: 'Operador: M. Quiroga', hash: '0x3f8…64e', status: 'Validado', detail: 'Peso 330 kg. ADG 1.47 kg/día.' },
    { date: '2026-05-20', label: 'Auditoría operativa', actor: 'Auditor BYC', hash: '0xd9b…231', status: 'Validado', detail: 'Sin desvíos. Documentación completa.' },
    { date: '2026-05-26', label: 'Estado actual', actor: '—', hash: '0xe44…ff0', status: 'En curso', detail: 'Peso actual 348 kg. Próxima pesada: 06-10.' },
    { date: '2026-08-20', label: 'Terminación estimada', actor: '—', hash: '—', status: 'Pendiente', detail: 'Peso objetivo 460 kg.' },
    { date: '2026-08-28', label: 'Venta y faena', actor: '—', hash: '—', status: 'Pendiente', detail: 'Frigorífico exportador asignado.' },
    { date: '2026-09-15', label: 'Liquidación inversores', actor: '—', hash: '—', status: 'Pendiente', detail: 'Distribución proporcional.' },
  ];

  const decisions = [
    { tag: 'Oportunidad', icon: 'trend', title: 'Replicar estrategia Lote Angus 001', body: 'Conversión 8% mejor que el promedio del último trimestre. Recomendación: estructurar emisión similar de USD 480k con mismo feedlot.', impact: '+USD 92k margen estimado', risk: 'Bajo', cta: 'Crear oportunidad' },
    { tag: 'Riesgo', icon: 'alert', title: 'Suba 11% costo del maíz', body: 'El costo de alimento aumentó. Recalcular margen proyectado para lotes en fondeo (002, 006).', impact: '−2.4 pp rentabilidad', risk: 'Moderado', cta: 'Recalcular margen' },
    { tag: 'Operación', icon: 'cow', title: 'Desvío peso Lote Brangus 003', body: 'Atraso de 6 días vs curva objetivo. Revisar plan nutricional del corral C-12 y validar consumo TMR.', impact: 'Margen lote −1.8 pp', risk: 'Moderado', cta: 'Abrir caso operativo' },
    { tag: 'Comunicación', icon: 'mail', title: 'Reportes pendientes', body: '23 inversores con vencimiento de actualización semanal. Generar reporte automático y enviar.', impact: '23 inversores', risk: 'Bajo', cta: 'Generar reportes' },
    { tag: 'Liquidez', icon: 'dollar', title: 'Liquidación Lote 005', body: 'Ciclo finalizado, frigorífico cobró el 86% de la operación. Aprobar distribución.', impact: 'USD 268k a distribuir', risk: 'Bajo', cta: 'Aprobar liquidación' },
  ];

  const oportunidades = lotes.filter(l => l.stage === 'fondeo');

  const inversorActual = {
    name: 'Tomás Iglesias',
    capital: 24800,
    valorActual: 27420,
    rendimiento: 10.6,
    proyeccion: 18.2,
    tokens: 2480,
    lotes: 3,
    fechaLiquidacion: '2026-08-20',
    portfolio: [
      { lote: 'BYC-001', invertido: 12000, valor: 13680, tokens: 1200, progreso: 58, eta: '2026-08-20', yieldP: 14.1 },
      { lote: 'BYC-003', invertido: 8800, valor: 9650, tokens: 880, progreso: 71, eta: '2026-07-30', yieldP: 11.8 },
      { lote: 'BYC-005', invertido: 4000, valor: 4090, tokens: 400, progreso: 100, eta: '2026-06-04', yieldP: 20.4 },
    ],
    liquidaciones: [
      { date: '2026-04-22', lote: 'BYC-099 (Q1)', amount: 1840, status: 'Pagada' },
      { date: '2026-01-18', lote: 'BYC-088', amount: 3120, status: 'Pagada' },
    ],
  };

  const kpisAdmin = {
    capitalAdministrado: 2400000,
    capitalTokenizado: 1840000,
    inversoresActivos: 128,
    inversoresInstitucionales: 14,
    lotesActivos: 9,
    lotesLiquidacion: 3,
    animalesActivos: 1250,
    animalesEngorde: 1010,
    animalesTerminados: 240,
    kgVivosProyectados: 565000,
    kgCarneProyectados: 322000,
    rentabilidadProyectada: 18.4,
    rentabilidadReal: 12.7,
    margenOperativo: 22.6,
    costoKgUSD: 2.18,
    fcr: 6.8,
    adg: 1.42,
    mortandad: 0.7,
    ocupacion: 82,
    exportacionesProyectadas: 2,
    riesgoPortafolio: 'Moderado',
    alertasCriticas: 3,
  };

  // Time series for charts
  const capitalSeries = [
    { x: 'Jul', v: 1180 }, { x: 'Ago', v: 1240 }, { x: 'Sep', v: 1390 },
    { x: 'Oct', v: 1520 }, { x: 'Nov', v: 1680 }, { x: 'Dic', v: 1820 },
    { x: 'Ene', v: 1960 }, { x: 'Feb', v: 2080 }, { x: 'Mar', v: 2180 },
    { x: 'Abr', v: 2280 }, { x: 'May', v: 2400 },
  ];
  const yieldByLote = [
    { lote: 'BYC-001', proj: 19.2, real: 14.1 },
    { lote: 'BYC-002', proj: 21.0, real: 0 },
    { lote: 'BYC-003', proj: 17.6, real: 11.8 },
    { lote: 'BYC-004', proj: 18.5, real: 18.9 },
    { lote: 'BYC-005', proj: 19.0, real: 20.4 },
    { lote: 'BYC-006', proj: 18.4, real: 0 },
  ];
  const engordeCurve = [
    { d: 0, target: 240, real: 240 }, { d: 14, target: 261, real: 264 },
    { d: 28, target: 282, real: 286 }, { d: 42, target: 303, real: 305 },
    { d: 56, target: 324, real: 322 }, { d: 70, target: 345, real: 348 },
    { d: 84, target: 366, real: null }, { d: 98, target: 387, real: null },
    { d: 112, target: 408, real: null }, { d: 126, target: 429, real: null },
    { d: 140, target: 450, real: null }, { d: 154, target: 460, real: null },
  ];
  const flujo = [
    { mes: 'Jun', in: 280, out: 180 }, { mes: 'Jul', in: 320, out: 210 },
    { mes: 'Ago', in: 410, out: 230 }, { mes: 'Sep', in: 580, out: 240 },
    { mes: 'Oct', in: 720, out: 260 }, { mes: 'Nov', in: 690, out: 250 },
  ];

  const operadorTasks = [
    { time: '07:00', label: 'Pesada matinal corral C-04', priority: 'Alta', done: true },
    { time: '08:30', label: 'Ronda sanitaria — Lote BYC-001', priority: 'Alta', done: true },
    { time: '09:30', label: 'Carga TMR comederos C-07 a C-12', priority: 'Media', done: true },
    { time: '11:00', label: 'Control veterinario — 3 animales con observación', priority: 'Alta', done: false },
    { time: '13:00', label: 'Inspección bebederos C-08', priority: 'Media', done: false },
    { time: '15:30', label: 'Pesada intermedia Lote BYC-003', priority: 'Alta', done: false },
    { time: '17:00', label: 'Reporte operativo diario', priority: 'Baja', done: false },
  ];

  const ordenesTrabajo = [
    { id: 'OT-241', titulo: 'Reparación bebedero corral C-08', area: 'Bebederos', prioridad: 'Alta', estado: 'En curso', responsable: 'J. Romero', vence: '2026-05-27', impacto: 'BYC-001' },
    { id: 'OT-238', titulo: 'Mantenimiento balanza Tru-Test #2', area: 'Balanzas', prioridad: 'Media', estado: 'Programada', responsable: 'L. Castro', vence: '2026-05-29', impacto: 'Todos' },
    { id: 'OT-235', titulo: 'Reemplazo sensor temperatura silo 3', area: 'Sensores', prioridad: 'Alta', estado: 'Vencida', responsable: 'J. Romero', vence: '2026-05-24', impacto: 'BYC-002' },
    { id: 'OT-230', titulo: 'Revisión cerco perimetral sector E', area: 'Alambrados', prioridad: 'Baja', estado: 'Programada', responsable: 'M. Quiroga', vence: '2026-06-03', impacto: '—' },
    { id: 'OT-228', titulo: 'Limpieza cámara CCTV pasillo central', area: 'Cámaras', prioridad: 'Baja', estado: 'Resuelta', responsable: 'L. Castro', vence: '2026-05-22', impacto: '—' },
  ];

  const exportaciones = [
    { dest: 'Unión Europea', frigorifico: 'Frigorífico Pampa', vol: 86, kgUSD: 8.40, fecha: '2026-09-12', estado: 'Documentado' },
    { dest: 'China', frigorifico: 'Frigorífico Centro Sur', vol: 142, kgUSD: 6.20, fecha: '2026-10-04', estado: 'En proceso' },
    { dest: 'Brasil', frigorifico: 'Frigorífico Pampa', vol: 64, kgUSD: 7.10, fecha: '2026-07-18', estado: 'Cobrado' },
    { dest: 'Chile', frigorifico: 'Frigorífico Litoral', vol: 38, kgUSD: 7.40, fecha: '2026-06-22', estado: 'Embarcado' },
  ];

  return { lotes, feedlots, inversores, trazabilidad, decisions, oportunidades, inversorActual, kpisAdmin, capitalSeries, yieldByLote, engordeCurve, flujo, operadorTasks, ordenesTrabajo, exportaciones };
})();

// Format helpers
window.fmt = {
  usd: (n, dec = 0) => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }),
  usdK: (n) => n >= 1e6 ? '$' + (n/1e6).toFixed(2) + 'M' : n >= 1e3 ? '$' + (n/1e3).toFixed(0) + 'k' : '$' + n,
  num: (n) => Number(n).toLocaleString('es-AR'),
  pct: (n, dec = 1) => Number(n).toFixed(dec) + '%',
  kg: (n) => Number(n).toLocaleString('es-AR') + ' kg',
  date: (s) => {
    const d = new Date(s);
    return d.toLocaleDateString('es-AR', { day: '2-digit', month: 'short', year: 'numeric' });
  },
};
