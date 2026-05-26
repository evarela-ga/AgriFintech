// Admin role screens: Dashboard, Decision Center, AI, Lotes, Tokenization, Passport, Liquidations, etc.

function AdminDashboard() {
  const k = MOCK.kpisAdmin;
  return (
    <div>
      <SectionHeader
        eyebrow="Dashboard ejecutivo · Live"
        title="Centro de comando AgroFintech"
        sub="Visibilidad en tiempo real sobre 9 lotes activos, USD 2,4M administrados y 128 inversores."
        actions={
          <>
            <button className="btn btn-secondary"><Icon.filter size={14} /> Filtros</button>
            <button className="btn btn-secondary"><Icon.download size={14} /> Exportar PDF</button>
            <button className="btn btn-primary"><Icon.plus size={14} /> Crear lote</button>
          </>
        }
      />

      {/* Critical alert banner */}
      <div style={{ marginBottom: 18, padding: '14px 18px', background: 'linear-gradient(90deg, rgba(216,154,43,.10), rgba(216,154,43,.02))', border: '1px solid #ecd9a3', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: '#D89A2B', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.alert size={16} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 13.5 }}>3 alertas críticas requieren tu decisión</div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>
            Suba 11 % maíz · Desvío peso BYC-003 · Liquidación pendiente BYC-005
          </div>
        </div>
        <button className="btn btn-gold btn-sm">Ir al Centro de Decisiones</button>
      </div>

      {/* Primary KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        <KPI label="Capital administrado" value={fmt.usdK(k.capitalAdministrado)} delta={12.4} sub="vs trimestre anterior" icon={<Icon.dollar size={15} />} spark={[1.18,1.24,1.39,1.52,1.68,1.82,1.96,2.08,2.18,2.28,2.40]} />
        <KPI label="Capital tokenizado" value={fmt.usdK(k.capitalTokenizado)} delta={9.8} sub="76,7 % del total" icon={<Icon.token size={15} />} spark={[1.0,1.1,1.2,1.3,1.45,1.55,1.65,1.72,1.78,1.82,1.84]} />
        <KPI label="Rentabilidad proyectada" value={`${k.rentabilidadProyectada}%`} delta={0.6} sub="Real acumulada 12,7 %" valueColor="var(--green-800)" icon={<Icon.trend size={15} />} spark={[15.2,16.1,16.8,17.0,17.4,17.6,17.9,18.0,18.1,18.3,18.4]} />
        <KPI label="Margen operativo" value={`${k.margenOperativo}%`} delta={-1.2} sub="Costo kg producido $2,18" icon={<Icon.spark size={15} />} spark={[24.5,24.1,23.8,23.6,23.2,23.0,22.9,22.8,22.7,22.6,22.6]} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 14 }}>
        <KPI label="Animales activos" value={fmt.num(k.animalesActivos)} sub={`${k.animalesEngorde} engorde · ${k.animalesTerminados} terminados`} icon={<Icon.cow size={15} />} />
        <KPI label="Lotes activos" value={k.lotesActivos} sub={`${k.lotesLiquidacion} en liquidación`} icon={<Icon.lote size={15} />} />
        <KPI label="Inversores activos" value={fmt.num(k.inversoresActivos)} sub={`${k.inversoresInstitucionales} institucionales`} icon={<Icon.users size={15} />} />
        <KPI label="Kg carne proyectados" value={fmt.num(k.kgCarneProyectados)} sub="565k kg vivos" icon={<Icon.scale size={15} />} />
      </div>

      {/* Operational metrics row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14, marginTop: 14 }}>
        <KPI label="ADG promedio" value={`${k.adg} kg/día`} delta={2.1} icon={<Icon.spark size={15} />} />
        <KPI label="Conversión (FCR)" value={k.fcr} sub="kg alim. / kg ganancia" icon={<Icon.flame size={15} />} />
        <KPI label="Mortandad" value={`${k.mortandad}%`} valueColor="var(--green-500)" sub="<1% objetivo" icon={<Icon.shield size={15} />} />
        <KPI label="Ocupación feedlot" value={`${k.ocupacion}%`} sub="4.500 cab. capacidad" icon={<Icon.feedlot size={15} />} />
        <KPI label="Exportaciones" value={k.exportacionesProyectadas} sub="UE · China en proceso" icon={<Icon.globe size={15} />} />
      </div>

      {/* Main charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 14, marginTop: 18 }}>
        <div className="card card-pad">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
            <div>
              <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Evolución del capital administrado</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>Últimos 11 meses · USD miles</div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {['11M','6M','3M','1M'].map((p, i) => (
                <button key={p} className={`btn btn-sm ${i === 0 ? 'btn-primary' : 'btn-secondary'}`}>{p}</button>
              ))}
            </div>
          </div>
          <LineArea data={MOCK.capitalSeries} height={250} color="#0E3B2E" />
        </div>
        <div className="card card-pad">
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Rentabilidad por lote</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 16 }}>Proyectada vs real (%)</div>
          <BarPair data={MOCK.yieldByLote} height={230} keys={[
            { key: 'proj', color: '#102A43' },
            { key: 'real', color: '#F5A524' },
          ]} />
          <div style={{ display: 'flex', gap: 16, marginTop: 12, fontSize: 11.5, color: 'var(--ink-3)' }}>
            <span><span style={{ display: 'inline-block', width: 8, height: 8, background: '#102A43', borderRadius: 2, marginRight: 6 }} />Proyectada</span>
            <span><span style={{ display: 'inline-block', width: 8, height: 8, background: '#F5A524', borderRadius: 2, marginRight: 6 }} />Real</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginTop: 14 }}>
        <div className="card card-pad">
          <div className="display" style={{ fontSize: 14.5, fontWeight: 600 }}>Curva de engorde — Lote BYC-001</div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2, marginBottom: 14 }}>Peso (kg) por día de ciclo</div>
          <MultiLine data={MOCK.engordeCurve} height={170} labelKey="d" lines={[
            { key: 'target', color: '#8A8F95', dashed: true },
            { key: 'real', color: '#00A878' },
          ]} />
          <div style={{ display: 'flex', gap: 12, marginTop: 8, fontSize: 11, color: 'var(--ink-3)' }}>
            <span><span style={{ display: 'inline-block', width: 10, height: 1, background: '#8A8F95', marginRight: 6, verticalAlign: 'middle' }} />Objetivo</span>
            <span><span style={{ display: 'inline-block', width: 10, height: 2, background: '#00A878', marginRight: 6, verticalAlign: 'middle' }} />Real</span>
          </div>
        </div>

        <div className="card card-pad">
          <div className="display" style={{ fontSize: 14.5, fontWeight: 600 }}>Proyección de flujo</div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2, marginBottom: 14 }}>Ingresos vs egresos (USD k)</div>
          <BarPair data={MOCK.flujo} height={170} labelKey="mes" keys={[
            { key: 'in', color: '#00C896' },
            { key: 'out', color: '#102A43' },
          ]} />
          <div style={{ display: 'flex', gap: 12, marginTop: 8, fontSize: 11, color: 'var(--ink-3)' }}>
            <span><span style={{ display: 'inline-block', width: 8, height: 8, background: '#00C896', borderRadius: 2, marginRight: 6 }} />Ingresos</span>
            <span><span style={{ display: 'inline-block', width: 8, height: 8, background: '#102A43', borderRadius: 2, marginRight: 6 }} />Egresos</span>
          </div>
        </div>

        <div className="card card-pad">
          <div className="display" style={{ fontSize: 14.5, fontWeight: 600 }}>Estado operacional</div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>Indicadores clave de planta</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 16, alignItems: 'center', justifyItems: 'center' }}>
            <Donut value={k.ocupacion} label="Ocupación" color="#0E3B2E" />
            <Donut value={98} label="Sanidad" color="#2E9E63" />
            <Donut value={91} label="Infraestructura" color="#143C50" />
            <Donut value={87} label="Documental" color="#C9A24B" />
          </div>
        </div>
      </div>

      {/* Feedlot map + Distribution */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14, marginTop: 14 }}>
        <div className="card card-pad">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
            <div>
              <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Mapa de feedlots</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>3 establecimientos · 4.500 cabezas capacidad</div>
            </div>
          </div>
          <FeedlotMap />
        </div>
        <div className="card card-pad">
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Distribución de inversores por ticket</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 18 }}>128 inversores activos</div>
          {[
            { l: 'Institucional', n: 14, pct: 64, color: '#00A878', usd: '1.54M' },
            { l: 'Grande (>50k)', n: 22, pct: 18, color: '#102A43', usd: '432k' },
            { l: 'Mediano (5-50k)', n: 48, pct: 14, color: '#F5A524', usd: '336k' },
            { l: 'Pequeño (<5k)', n: 44, pct: 4, color: '#8A8F95', usd: '96k' },
          ].map(s => (
            <div key={s.l} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 12.5 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 8, height: 8, background: s.color, borderRadius: 2 }} />
                  <span style={{ fontWeight: 500 }}>{s.l}</span>
                  <span style={{ color: 'var(--ink-3)' }}>· {s.n} inversores</span>
                </div>
                <div className="mono" style={{ color: 'var(--ink-2)', fontWeight: 600 }}>USD {s.usd}</div>
              </div>
              <div className="progress-track"><div className="progress-fill" style={{ width: `${s.pct}%`, background: s.color }} /></div>
            </div>
          ))}
        </div>
      </div>

      {/* Active lotes table */}
      <div className="card mt-4" style={{ overflow: 'hidden' }}>
        <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Lotes ganaderos activos</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>9 lotes en distintas etapas del ciclo</div>
          </div>
          <button className="btn btn-secondary btn-sm">Ver todos <Icon.arrowRight size={12} /></button>
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th>Lote</th><th>Feedlot</th><th>Animales</th><th>Estado</th><th>Progreso</th><th>Peso</th><th>ADG</th><th>FCR</th><th>Rent. proj.</th><th>Riesgo</th>
            </tr>
          </thead>
          <tbody>
            {MOCK.lotes.map(l => (
              <tr key={l.id} className="row-hover">
                <td>
                  <div style={{ fontWeight: 600 }}>{l.name}</div>
                  <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)' }}>{l.id} · {l.breed}</div>
                </td>
                <td><span style={{ fontSize: 12.5 }}>{l.feedlot}</span></td>
                <td className="mono">{l.head}</td>
                <td><LoteStatusBadge stage={l.stage} status={l.status} /></td>
                <td style={{ width: 140 }}>
                  <div className="progress-track" style={{ marginBottom: 4 }}><div className="progress-fill" style={{ width: `${l.fundingProgress}%` }} /></div>
                  <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>{l.fundingProgress}%</div>
                </td>
                <td className="mono">{l.weightCurrent}/{l.weightTarget}</td>
                <td className="mono">{l.adg || '—'}</td>
                <td className="mono">{l.fcr || '—'}</td>
                <td className="mono" style={{ color: 'var(--green-800)', fontWeight: 600 }}>{l.yieldTarget}%</td>
                <td><span className={`badge ${l.risk === 'Bajo' ? 'badge-green' : l.risk === 'Moderado' ? 'badge-gold' : 'badge-red'}`}>{l.risk}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick actions */}
      <div className="card card-pad mt-4">
        <div className="display" style={{ fontSize: 14.5, fontWeight: 600, marginBottom: 12 }}>Acciones rápidas</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
          {[
            ['Crear lote', 'plus'], ['Tokenizar lote', 'token'], ['Publicar oportunidad', 'trend'],
            ['Aprobar docs', 'shield'], ['Generar reporte', 'doc'], ['Ver liquidaciones', 'dollar'], ['Auditar', 'eye'],
          ].map(([l, i], n) => {
            const II = Icon[i];
            return (
              <button key={n} className="btn btn-secondary" style={{ flexDirection: 'column', height: 70, fontSize: 11.5, padding: 8 }}>
                <II size={16} />
                <span style={{ marginTop: 4 }}>{l}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function LoteStatusBadge({ stage, status }) {
  const map = {
    fondeo: 'badge-gold',
    engorde: 'badge-blue',
    terminado: 'badge-green',
    liquidacion: 'badge-dark',
    borrador: 'badge-gray',
  };
  return <span className={`badge ${map[stage] || 'badge-gray'}`}><span className="dot" /> {status}</span>;
}

function FeedlotMap() {
  return (
    <div className="map-bg" style={{ width: '100%', height: 320, borderRadius: 12, position: 'relative', border: '1px solid var(--line)', overflow: 'hidden' }}>
      {/* Argentina sketch */}
      <svg viewBox="0 0 600 320" style={{ width: '100%', height: '100%' }}>
        <path d="M260 30 Q280 50 290 90 Q298 130 310 170 Q325 210 320 250 Q318 280 295 305 Q280 315 270 305 Q260 290 255 270 Q250 235 245 200 Q240 165 230 130 Q225 100 235 70 Q245 40 260 30 Z"
              fill="rgba(7,26,45,.06)" stroke="rgba(7,26,45,.2)" strokeWidth="1" />
        {/* Pins */}
        {[
          { x: 260, y: 165, name: 'Córdoba Norte', lotes: 3, cab: 1485, color: '#00A878' },
          { x: 278, y: 175, name: 'Santa Fe Centro', lotes: 2, cab: 980, color: '#102A43' },
          { x: 290, y: 215, name: 'Buenos Aires Oeste', lotes: 2, cab: 1210, color: '#F5A524' },
        ].map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="20" fill={p.color} opacity=".18" />
            <circle cx={p.x} cy={p.y} r="9" fill={p.color} />
            <circle cx={p.x} cy={p.y} r="3" fill="#fff" />
            <text x={p.x + 16} y={p.y - 4} fontSize="11" fill="#0F1418" fontFamily="Inter" fontWeight="600">{p.name}</text>
            <text x={p.x + 16} y={p.y + 9} fontSize="10" fill="#5A6168" fontFamily="JetBrains Mono">{p.lotes} lotes · {p.cab} cab</text>
          </g>
        ))}
      </svg>
      <div style={{ position: 'absolute', bottom: 12, left: 12, padding: '6px 10px', background: 'rgba(255,255,255,.9)', borderRadius: 8, fontSize: 10.5, color: 'var(--ink-3)', backdropFilter: 'blur(8px)' }}>
        Argentina · 3 establecimientos
      </div>
    </div>
  );
}

// ============== DECISION CENTER ==============
function DecisionCenter() {
  const [acted, setActed] = useState({});
  return (
    <div>
      <SectionHeader
        eyebrow="AgroAI · Recomendaciones priorizadas"
        title="Centro de Decisiones"
        sub="5 decisiones críticas detectadas por el agente ejecutivo. Cada acción tiene impacto cuantificado."
        actions={
          <>
            <button className="btn btn-secondary"><Icon.filter size={14} /> Filtrar por riesgo</button>
            <button className="btn btn-dark"><Icon.ai size={14} /> Recalcular con AgroAI</button>
          </>
        }
      />

      {/* Top summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 18 }}>
        <KPI label="Decisiones pendientes" value="5" sub="2 críticas, 3 normales" icon={<Icon.sparkle size={15} />} valueColor="var(--gold)" />
        <KPI label="Impacto agregado" value="+$92k" delta={3.8} sub="Si se ejecutan todas" valueColor="var(--green-800)" icon={<Icon.dollar size={15} />} />
        <KPI label="Lotes en riesgo" value="2" sub="BYC-003, BYC-002" icon={<Icon.alert size={15} />} />
        <KPI label="Última actualización" value="Hace 4 min" sub="AgroAI sync continuo" icon={<Icon.ai size={15} />} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
        {MOCK.decisions.map((d, i) => {
          const II = Icon[d.icon] || Icon.sparkle;
          const tagColors = { Oportunidad: 'badge-green', Riesgo: 'badge-red', Operación: 'badge-gold', Comunicación: 'badge-blue', Liquidez: 'badge-dark' };
          return (
            <div key={i} className="card card-pad-lg" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ display: 'flex', gap: 12, flex: 1 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--green-50)', color: 'var(--green-800)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <II size={18} />
                  </div>
                  <div>
                    <span className={`badge ${tagColors[d.tag]}`}>{d.tag}</span>
                    <div className="display" style={{ fontSize: 16, fontWeight: 600, marginTop: 8, color: 'var(--ink)' }}>{d.title}</div>
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 13.5, color: 'var(--ink-3)', lineHeight: 1.55 }}>{d.body}</div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div style={{ padding: 12, background: 'var(--bg-sand)', borderRadius: 10 }}>
                  <div style={{ fontSize: 10.5, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.06em' }}>Impacto esperado</div>
                  <div className="display" style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>{d.impact}</div>
                </div>
                <div style={{ padding: 12, background: 'var(--bg-sand)', borderRadius: 10 }}>
                  <div style={{ fontSize: 10.5, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.06em' }}>Riesgo</div>
                  <div className="display" style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>{d.risk}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button className="btn btn-ghost btn-sm">Posponer</button>
                <button className="btn btn-ghost btn-sm">Ver detalle</button>
                <button className={`btn btn-sm ${acted[i] ? 'btn-secondary' : 'btn-primary'}`} onClick={() => setActed(a => ({ ...a, [i]: !a[i] }))}>
                  {acted[i] ? <><Icon.check size={12} /> Ejecutada</> : <>{d.cta}</>}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sensitivity simulator */}
      <div className="card card-pad-lg mt-4">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <div className="h-eyebrow">Análisis de sensibilidad</div>
            <div className="display" style={{ fontSize: 22, fontWeight: 600, marginTop: 4 }}>Escenarios sobre el portafolio</div>
          </div>
          <span className="badge badge-blue">9 lotes · USD 2,4M</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {[
            { l: 'Pesimista', y: 6.2, m: 'Precio carne −11 %, maíz +15 %, ADG −0,2', color: '#EF4444', bg: 'rgba(239,68,68,.08)' },
            { l: 'Base', y: 18.4, m: 'Condiciones actuales sostenidas', color: '#102A43', bg: 'rgba(16,42,67,.08)' },
            { l: 'Optimista', y: 26.1, m: 'Precio carne +8 %, maíz −5 %, ADG +0,1', color: '#00C896', bg: 'rgba(0,168,120,.10)' },
          ].map((s, i) => (
            <div key={i} style={{ padding: 18, border: `1px solid ${s.color}33`, background: s.bg, borderRadius: 12 }}>
              <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.1em', color: s.color, fontWeight: 600 }}>{s.l}</div>
              <div className="display" style={{ fontSize: 32, fontWeight: 600, marginTop: 8, color: s.color }}>{s.y}%</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 8, lineHeight: 1.55 }}>{s.m}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { AdminDashboard, DecisionCenter, LoteStatusBadge, FeedlotMap });
