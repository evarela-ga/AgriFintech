// Investor role screens: Dashboard, Opportunities, Detail, Wizard, Simulator, Liquidations, Reports

function InvestorDashboard({ setView }) {
  const inv = MOCK.inversorActual;
  return (
    <div>
      <SectionHeader
        eyebrow={`Hola, ${inv.name.split(' ')[0]}`}
        title="Tu cartera ganadera"
        sub="Activos reales, trazabilidad on-chain y liquidación al cierre de ciclo."
        actions={<><button className="btn btn-secondary" onClick={() => setView('inv-simulator')}><Icon.spark size={14}/> Simulador</button><button className="btn btn-primary" onClick={() => setView('inv-opportunities')}><Icon.plus size={14}/> Invertir</button></>}
      />

      {/* Hero portfolio card */}
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr' }}>
          <div style={{ padding: 28, background: 'linear-gradient(140deg, #071A2D 0%, #00845C 100%)', color: '#fff', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: -60, top: -60, width: 220, height: 220, background: 'radial-gradient(circle, rgba(245,165,36,.18), transparent 70%)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.15em', color: '#38BDF8' }}>Valor actual estimado</div>
                <div className="display" style={{ fontSize: 48, fontWeight: 600, letterSpacing: '-0.02em', marginTop: 8 }}>
                  ${inv.valorActual.toLocaleString()}
                </div>
                <div style={{ fontSize: 14, marginTop: 6, color: '#7CDDB6' }}>
                  <span style={{ color: '#7adba1', fontWeight: 600 }}>▲ +${(inv.valorActual - inv.capital).toLocaleString()} ({inv.rendimiento}%)</span> · capital ${inv.capital.toLocaleString()}
                </div>
              </div>
              <span className="badge badge-gold">3 lotes activos</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 28 }}>
              <div>
                <div style={{ fontSize: 10.5, color: '#a5b3bb', textTransform: 'uppercase', letterSpacing: '.06em' }}>Tokens</div>
                <div className="mono" style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>{inv.tokens.toLocaleString()} BYC</div>
              </div>
              <div>
                <div style={{ fontSize: 10.5, color: '#a5b3bb', textTransform: 'uppercase', letterSpacing: '.06em' }}>Cabezas equiv.</div>
                <div className="mono" style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>~ 26</div>
              </div>
              <div>
                <div style={{ fontSize: 10.5, color: '#a5b3bb', textTransform: 'uppercase', letterSpacing: '.06em' }}>Kg carne proy.</div>
                <div className="mono" style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>5.420</div>
              </div>
              <div>
                <div style={{ fontSize: 10.5, color: '#a5b3bb', textTransform: 'uppercase', letterSpacing: '.06em' }}>Próx. liquid.</div>
                <div className="mono" style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>04 jun</div>
              </div>
            </div>
          </div>

          <div style={{ padding: 28 }}>
            <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Evolución de tu inversión</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>Último año · USD</div>
            <div style={{ marginTop: 14 }}>
              <LineArea data={[
                { x: 'Jun', v: 24800 }, { x: 'Jul', v: 24800 }, { x: 'Ago', v: 25200 },
                { x: 'Sep', v: 25640 }, { x: 'Oct', v: 25980 }, { x: 'Nov', v: 26320 },
                { x: 'Dic', v: 26580 }, { x: 'Ene', v: 26780 }, { x: 'Feb', v: 26920 },
                { x: 'Mar', v: 27080 }, { x: 'Abr', v: 27260 }, { x: 'May', v: 27420 },
              ]} height={160} color="#0E3B2E" />
            </div>
            <div style={{ display: 'flex', gap: 16, marginTop: 14, fontSize: 12 }}>
              <div>
                <div style={{ color: 'var(--ink-4)', fontSize: 11 }}>Rentabilidad proyectada</div>
                <div className="mono" style={{ fontSize: 18, fontWeight: 600, color: 'var(--green-700)' }}>+{inv.proyeccion}%</div>
              </div>
              <div>
                <div style={{ color: 'var(--ink-4)', fontSize: 11 }}>Real acumulada</div>
                <div className="mono" style={{ fontSize: 18, fontWeight: 600 }}>+{inv.rendimiento}%</div>
              </div>
              <div>
                <div style={{ color: 'var(--ink-4)', fontSize: 11 }}>Volatilidad 90d</div>
                <div className="mono" style={{ fontSize: 18, fontWeight: 600 }}>±2,4%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BeefYield Club level chip */}
      <div style={{ marginBottom: 14 }}>
        <LevelChip onOpen={() => setView('inv-club')} />
      </div>

      {/* Portfolio breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 14 }}>
        <div className="card card-pad-lg">
          <div className="display" style={{ fontSize: 16, fontWeight: 600 }}>Mis inversiones</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 16 }}>3 lotes activos · participación detallada</div>

          {inv.portfolio.map((p, i) => {
            const lote = MOCK.lotes.find(l => l.id === p.lote);
            const gain = p.valor - p.invertido;
            const pct = (gain / p.invertido * 100).toFixed(1);
            return (
              <div key={i} style={{ padding: 16, border: '1px solid var(--line)', borderRadius: 12, marginBottom: 10, background: '#fff' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontWeight: 600 }}>{lote.name}</span>
                      <LoteStatusBadge stage={lote.stage} status={lote.status} />
                    </div>
                    <div className="mono" style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 3 }}>{p.lote} · {p.tokens.toLocaleString()} BYC · ETA {fmt.date(p.eta)}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="mono" style={{ fontSize: 18, fontWeight: 600 }}>${p.valor.toLocaleString()}</div>
                    <div className="mono" style={{ fontSize: 12, color: gain > 0 ? 'var(--green-700)' : 'var(--ink-3)' }}>+${gain.toLocaleString()} ({pct}%)</div>
                  </div>
                </div>
                <div style={{ marginTop: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--ink-3)', marginBottom: 4 }}>
                    <span>Progreso del ciclo</span>
                    <span className="mono">{p.progreso}%</span>
                  </div>
                  <div className="progress-track"><div className="progress-fill" style={{ width: `${p.progreso}%` }} /></div>
                </div>
                <div style={{ display: 'flex', gap: 16, marginTop: 14, fontSize: 11.5, color: 'var(--ink-3)' }}>
                  <span>Capital <span className="mono" style={{ color: 'var(--ink)' }}>${p.invertido.toLocaleString()}</span></span>
                  <span>Rent. proy. <span className="mono" style={{ color: 'var(--green-700)' }}>{p.yieldP}%</span></span>
                  <span style={{ marginLeft: 'auto' }}><a style={{ color: 'var(--green-700)', cursor: 'pointer' }}>Ver pasaporte digital →</a></span>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Asesor AI */}
          <div className="card card-pad" style={{ background: 'linear-gradient(140deg, #102A43, #071A2D)', color: '#fff' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(56,189,248,.18)', color: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.ai size={16}/></div>
              <div>
                <div className="display" style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>Mi Asesor AgroAI</div>
                <div style={{ fontSize: 12.5, color: '#cfd8de', marginTop: 6, lineHeight: 1.55 }}>
                  Tu cartera viene dentro del escenario base. El Lote BYC-005 liquida el 4 de junio (≈ USD 4.090 a tu cuenta). ¿Querés simular reinversión?
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                  <button className="btn btn-gold btn-sm">Simular reinversión</button>
                  <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,.08)', color: '#fff' }}>Hablar con asesor</button>
                </div>
              </div>
            </div>
          </div>

          {/* Próximos eventos */}
          <div className="card card-pad">
            <div className="display" style={{ fontSize: 14, fontWeight: 600 }}>Próximos eventos</div>
            <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { d: '04 jun', t: 'Liquidación BYC-005', sub: 'Pago estimado USD 4.090', icon: 'dollar', color: 'var(--green-700)' },
                { d: '10 jun', t: 'Pesada Lote BYC-001', sub: 'Reporte automático en tu panel', icon: 'scale', color: 'var(--ink-2)' },
                { d: '15 jun', t: 'Reporte mensual', sub: 'PDF en tu sección Documentos', icon: 'doc', color: 'var(--ink-2)' },
                { d: '30 jul', t: 'Cierre BYC-003', sub: 'Liquidación estimada en Q3', icon: 'check', color: 'var(--ink-2)' },
              ].map((e, i) => {
                const II = Icon[e.icon];
                return (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div style={{ width: 36, textAlign: 'center', flexShrink: 0 }}>
                      <div className="mono" style={{ fontSize: 11, color: 'var(--ink-4)' }}>{e.d.split(' ')[1]}</div>
                      <div className="display" style={{ fontSize: 18, fontWeight: 600, color: e.color }}>{e.d.split(' ')[0]}</div>
                    </div>
                    <div style={{ flex: 1, padding: 8, borderLeft: '2px solid var(--line)' }}>
                      <div style={{ fontSize: 12.5, fontWeight: 500 }}>{e.t}</div>
                      <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{e.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div className="card card-pad">
            <div className="display" style={{ fontSize: 14, fontWeight: 600 }}>Acceso rápido</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 12 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setView('inv-opportunities')}><Icon.trend size={12}/> Oportunidades</button>
              <button className="btn btn-secondary btn-sm" onClick={() => setView('inv-traceability')}><Icon.hash size={12}/> Trazabilidad</button>
              <button className="btn btn-secondary btn-sm" onClick={() => setView('inv-liquidations')}><Icon.dollar size={12}/> Liquidaciones</button>
              <button className="btn btn-secondary btn-sm" onClick={() => setView('inv-reports')}><Icon.doc size={12}/> Reportes</button>
            </div>
          </div>
        </div>
      </div>

      {/* Liquidations history */}
      <div className="card mt-4" style={{ overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Historial de liquidaciones</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>Cobros recibidos en tu cuenta BYC</div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => setView('inv-liquidations')}>Ver todas <Icon.arrowRight size={12}/></button>
        </div>
        <table className="tbl">
          <thead><tr><th>Fecha</th><th>Lote</th><th>Capital</th><th>Ganancia</th><th>Neto</th><th>Estado</th></tr></thead>
          <tbody>
            {inv.liquidaciones.map((l, i) => (
              <tr key={i}>
                <td className="mono">{fmt.date(l.date)}</td>
                <td>{l.lote}</td>
                <td className="mono">${(l.amount * 0.78).toFixed(0)}</td>
                <td className="mono" style={{ color: 'var(--green-700)' }}>+${(l.amount * 0.22).toFixed(0)}</td>
                <td className="mono" style={{ fontWeight: 600 }}>${l.amount.toLocaleString()}</td>
                <td><span className="badge badge-green">{l.status}</span></td>
              </tr>
            ))}
            <tr style={{ background: '#F8FAFC' }}>
              <td className="mono">04/06/2026</td>
              <td>BYC-005 Hereford 005</td>
              <td className="mono">$4.000</td>
              <td className="mono" style={{ color: 'var(--green-700)' }}>+$90</td>
              <td className="mono" style={{ fontWeight: 600 }}>$4.090</td>
              <td><span className="badge badge-gold">Próxima</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============== OPPORTUNITIES (Investor) ==============
function OpportunitiesScreen({ onSelect }) {
  return (
    <div>
      <SectionHeader
        eyebrow="Marketplace · 3 oportunidades activas"
        title="Lotes abiertos a inversión"
        sub="Cada lote es un activo respaldado por hacienda real, gestionado profesionalmente."
        actions={<><button className="btn btn-secondary"><Icon.filter size={14}/> Filtros</button><button className="btn btn-secondary"><Icon.spark size={14}/> Ordenar por rentabilidad</button></>}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {MOCK.oportunidades.map((l, i) => (
          <div key={l.id} className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div className="ph-img" style={{ height: 160, borderRadius: 0, border: 'none', borderBottom: '1px solid var(--line)' }}>{l.feedlot.toUpperCase()}</div>
            <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)' }}>{l.id} · {l.breed}</div>
                  <div className="display" style={{ fontSize: 17, fontWeight: 600, marginTop: 4 }}>{l.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}><Icon.pin size={10}/> {l.location}</div>
                </div>
                <span className="badge badge-gold">En fondeo</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginTop: 6 }}>
                <Mini label="Cabezas" value={l.head} />
                <Mini label="Plazo" value="6 meses" />
                <Mini label="Rent. objetivo" value={`${l.yieldTarget}%`} />
                <Mini label="Riesgo" value={l.risk} />
                <Mini label="Ticket mín." value="USD 500" />
                <Mini label="Destino" value={l.destino} />
              </div>

              <div style={{ marginTop: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 4 }}>
                  <span style={{ color: 'var(--ink-3)' }}>{fmt.usdK(l.raisedUSD)} de {fmt.usdK(l.budgetUSD)}</span>
                  <span className="mono" style={{ fontWeight: 600 }}>{l.fundingProgress}%</span>
                </div>
                <div className="progress-track"><div className="progress-fill gold" style={{ width: `${l.fundingProgress}%` }} /></div>
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => onSelect(l.id, 'detail')}>Ver detalle</button>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => onSelect(l.id, 'invest')}>Invertir</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card card-pad mt-4" style={{ background: 'var(--bg-sand)', borderStyle: 'dashed' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 10, background: '#fff', color: 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.bell size={18}/></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Próximas emisiones</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 3 }}>Activá notificaciones para enterarte primero de oportunidades exclusivas.</div>
          </div>
          <button className="btn btn-secondary btn-sm">Activar alertas</button>
        </div>
      </div>
    </div>
  );
}

// ============== OPPORTUNITY DETAIL ==============
function OpportunityDetail({ loteId, goBack, onInvest }) {
  const l = MOCK.lotes.find(x => x.id === loteId) || MOCK.lotes[1];
  return (
    <div>
      <button className="btn btn-ghost btn-sm" onClick={goBack} style={{ marginBottom: 12 }}>← Volver a oportunidades</button>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
        <div>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="ph-img" style={{ height: 280, borderRadius: 0, border: 'none' }}>{l.feedlot.toUpperCase()} · IMAGEN AÉREA DEL FEEDLOT</div>
            <div style={{ padding: 28 }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--ink-4)' }}>{l.id} · {l.breed}</div>
              <div className="display" style={{ fontSize: 30, fontWeight: 600, marginTop: 6 }}>{l.name}</div>
              <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
                <span className="badge badge-gold">En fondeo</span>
                <span className="badge badge-gray"><Icon.pin size={11}/> {l.location}</span>
                <span className="badge badge-gray"><Icon.globe size={11}/> {l.destino}</span>
                <span className="badge badge-blue">Riesgo {l.risk}</span>
              </div>

              <div style={{ marginTop: 24 }}>
                <div className="h-eyebrow">Resumen ejecutivo</div>
                <div style={{ fontSize: 14, color: 'var(--ink-2)', marginTop: 8, lineHeight: 1.65 }}>
                  Lote de {l.head} cabezas de raza {l.breed}, ingresando al ciclo de engorde en {l.feedlot}. La operación apunta a {l.destino.toLowerCase()}, con un peso objetivo de {l.weightTarget} kg y un plazo de aproximadamente 6 meses. El feedlot cuenta con certificación SENASA y trazabilidad documentada por GoodApps.
                </div>
              </div>

              <div style={{ marginTop: 24 }}>
                <div className="h-eyebrow">Información del lote</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 10 }}>
                  <Mini label="Cabezas" value={l.head} />
                  <Mini label="Peso inicial" value={`${l.weightInitial} kg`} />
                  <Mini label="Peso objetivo" value={`${l.weightTarget} kg`} />
                  <Mini label="Plazo estimado" value="6 meses" />
                  <Mini label="Costo / kg producido" value="USD 2,12" />
                  <Mini label="Precio estimado venta" value="USD 3,40 / kg" />
                </div>
              </div>

              <div style={{ marginTop: 24 }}>
                <div className="h-eyebrow">Riesgos principales</div>
                <ul style={{ marginTop: 8, paddingLeft: 18, fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.7 }}>
                  <li>Volatilidad del precio internacional de la carne y tipo de cambio.</li>
                  <li>Costo del maíz: sensibilidad principal del margen operativo.</li>
                  <li>Riesgo sanitario: mitigado con plan veterinario y monitoreo diario.</li>
                  <li>Riesgo regulatorio: cambios en política tributaria o de exportación.</li>
                </ul>
              </div>

              <div style={{ marginTop: 24 }}>
                <div className="h-eyebrow">Documentación disponible</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6, marginTop: 10 }}>
                  {['Whitepaper del token', 'Contrato fiduciario', 'Plan operativo del feedlot', 'Plan sanitario', 'Términos económicos', 'Auditoría de origen'].map((d, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', border: '1px solid var(--line)', borderRadius: 8, fontSize: 12.5 }}>
                      <Icon.doc size={13}/> <span style={{ flex: 1 }}>{d}</span> <Icon.download size={12}/>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky invest card */}
        <div>
          <div className="card card-pad-lg" style={{ position: 'sticky', top: 80 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div className="h-eyebrow">Rentabilidad esperada</div>
                <div className="display" style={{ fontSize: 40, fontWeight: 600, color: 'var(--green-800)', marginTop: 4 }}>{l.yieldTarget}%</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>Escenario base · 6 meses</div>
              </div>
              <span className="badge badge-gold">En fondeo</span>
            </div>

            <div style={{ marginTop: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                <span style={{ color: 'var(--ink-3)' }}>Progreso de fondeo</span>
                <span className="mono" style={{ fontWeight: 600 }}>{l.fundingProgress}%</span>
              </div>
              <div className="progress-track"><div className="progress-fill gold" style={{ width: `${l.fundingProgress}%` }} /></div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 6 }}>
                {fmt.usd(l.raisedUSD)} de {fmt.usd(l.budgetUSD)} · 18 días para cierre
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 20, padding: 14, background: 'var(--bg-sand)', borderRadius: 10 }}>
              {[
                ['Ticket mínimo', 'USD 500'],
                ['Ticket máximo', 'USD 100.000'],
                ['Tokens / USD', '1 BYC = USD 10'],
                ['Comisión gestión', '1,5 % anual'],
                ['Performance fee', '20 % s/ ganancia'],
                ['Lock-up', 'Hasta cierre del lote'],
              ].map(([k, v], i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                  <span style={{ color: 'var(--ink-3)' }}>{k}</span>
                  <span className="mono" style={{ fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>

            <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 18 }} onClick={onInvest}>
              Invertir ahora <Icon.arrowRight size={15}/>
            </button>
            <div style={{ fontSize: 11, color: 'var(--ink-4)', textAlign: 'center', marginTop: 10, lineHeight: 1.5 }}>
              Las proyecciones son estimativas. La inversión queda sujeta a aprobación KYC y aceptación de términos.
            </div>
          </div>

          <div className="card card-pad mt-4">
            <div className="display" style={{ fontSize: 14, fontWeight: 600 }}>Equipo operador</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
              <Team name="AgroComex" role="Originación + comercialización" tag="CampoAmigo" />
              <Team name="Feedlot Santa Fe Centro" role="Operación ganadera" tag="Operador" />
              <Team name="GoodApps" role="Tecnología, trazabilidad, IA" tag="Tech partner" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Team({ name, role, tag }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--line-soft)' }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--bg-sand)', color: 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600 }}>{name.split(' ').map(n => n[0]).slice(0,2).join('')}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, fontWeight: 500 }}>{name}</div>
        <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{role}</div>
      </div>
      <span className="badge badge-gray">{tag}</span>
    </div>
  );
}

// ============== INVESTMENT WIZARD ==============
function InvestmentWizard({ loteId, onClose, onComplete }) {
  const l = MOCK.lotes.find(x => x.id === loteId) || MOCK.lotes[1];
  const [step, setStep] = useState(0);
  const [amount, setAmount] = useState(2000);
  const [accepted, setAccepted] = useState(false);
  const [checks, setChecks] = useState({});
  const allChecked = ['plazo','noGuarantee','cons','risks','docs','profile'].every(k => checks[k]);

  const tokens = Math.floor(amount / 10);
  const pctLote = (amount / l.budgetUSD * 100).toFixed(2);
  const proj = (amount * (1 + l.yieldTarget/100 * 0.5)).toFixed(0);

  const steps = ['Monto', 'Confirmar', 'Términos', 'Comprobante'];

  return (
    <Modal open onClose={onClose} maxWidth={580}
      title="Invertir en este lote"
      sub={l.name}
      footer={
        <>
          {step > 0 && step < 3 && <button className="btn btn-secondary" onClick={() => setStep(step-1)}>Anterior</button>}
          {step < 2 && <button className="btn btn-primary" onClick={() => setStep(step+1)}>Continuar <Icon.arrowRight size={14}/></button>}
          {step === 2 && <button className="btn btn-primary" disabled={!accepted || !allChecked} onClick={() => setStep(3)} style={{ opacity: (accepted && allChecked) ? 1 : .5 }}>Confirmar inversión</button>}
          {step === 3 && <button className="btn btn-primary" onClick={onComplete}>Ir a mi panel <Icon.arrowRight size={14}/></button>}
        </>
      }
    >
      {/* Stepper */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className={`step-dot ${i < step ? 'done' : i === step ? 'active' : ''}`}>
                {i < step ? <Icon.check size={11}/> : i+1}
              </div>
              <span style={{ fontSize: 11.5, color: i === step ? 'var(--ink)' : 'var(--ink-4)', fontWeight: i === step ? 600 : 400 }}>{s}</span>
            </div>
            {i < steps.length - 1 && <div style={{ flex: 1, height: 1, background: i < step ? 'var(--green-700)' : 'var(--line)' }} />}
          </React.Fragment>
        ))}
      </div>

      {step === 0 && (
        <div>
          <Field label="Monto a invertir (USD)" value={`$${amount.toLocaleString()}`}>
            <input type="range" min="500" max="50000" step="500" value={amount} onChange={e => setAmount(+e.target.value)} style={{ width: '100%' }} />
          </Field>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginTop: 10 }}>
            {[500, 2000, 5000, 10000].map(v => (
              <button key={v} className={`btn btn-sm ${amount === v ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setAmount(v)}>${v.toLocaleString()}</button>
            ))}
          </div>
          <div className="card-pad" style={{ background: 'var(--bg-sand)', borderRadius: 10, marginTop: 20, padding: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--ink-4)', textTransform: 'uppercase' }}>Tokens estimados</div>
                <div className="display mono" style={{ fontSize: 22, fontWeight: 600 }}>{tokens.toLocaleString()} BYC</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--ink-4)', textTransform: 'uppercase' }}>Participación lote</div>
                <div className="display mono" style={{ fontSize: 22, fontWeight: 600 }}>{pctLote}%</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--ink-4)', textTransform: 'uppercase' }}>Retorno estimado</div>
                <div className="display mono" style={{ fontSize: 22, fontWeight: 600, color: 'var(--green-800)' }}>${(+proj).toLocaleString()}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--ink-4)', textTransform: 'uppercase' }}>Cabezas equiv.</div>
                <div className="display mono" style={{ fontSize: 22, fontWeight: 600 }}>~ {Math.floor(amount / 1500)}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div>
          <div style={{ fontSize: 14, color: 'var(--ink-2)' }}>Revisá la información antes de confirmar:</div>
          <div className="card-pad" style={{ background: 'var(--bg-sand)', borderRadius: 10, padding: 18, marginTop: 14 }}>
            {[
              ['Lote', l.name],
              ['Monto', `USD ${amount.toLocaleString()}`],
              ['Tokens BYC', tokens.toLocaleString()],
              ['Participación', `${pctLote}%`],
              ['Plazo estimado', '6 meses'],
              ['Rent. proyectada', `${l.yieldTarget}%`],
              ['Comisión gestión', '1,5 % anual'],
              ['Performance fee', '20 % s/ ganancia'],
              ['Pago desde', 'Wallet BYC interna'],
            ].map(([k, v], i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 8 ? '1px solid rgba(0,0,0,.05)' : 'none', fontSize: 13 }}>
                <span style={{ color: 'var(--ink-3)' }}>{k}</span>
                <span style={{ fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <ResponsibleChecklist checks={checks} setChecks={setChecks} />
          <div style={{ marginTop: 22, fontSize: 14, color: 'var(--ink-2)', fontWeight: 600 }}>Términos y condiciones</div>
          <div style={{ padding: 14, border: '1px solid var(--line)', borderRadius: 10, marginTop: 8, maxHeight: 140, overflowY: 'auto', fontSize: 12, color: 'var(--ink-3)', lineHeight: 1.55 }}>
            <p style={{ margin: '0 0 6px' }}><strong>1.</strong> Cada token BYC representa una participación fraccionada en el ciclo de engorde de un lote específico. El activo subyacente es la hacienda y los derechos económicos de su venta.</p>
            <p style={{ margin: '0 0 6px' }}><strong>2.</strong> El capital y la ganancia distribuible se liquidan al cierre del ciclo. No hay rescate anticipado salvo mercado secundario.</p>
            <p style={{ margin: '0 0 6px' }}><strong>3.</strong> Las proyecciones son estimativas. Riesgos: sanitarios, climáticos, de mercado y FX.</p>
            <p style={{ margin: '0 0 6px' }}><strong>4.</strong> Comisiones: 1,5 % anual de gestión + 20 % s/ ganancia.</p>
          </div>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginTop: 12, fontSize: 13 }}>
            <input type="checkbox" checked={accepted} onChange={e => setAccepted(e.target.checked)} style={{ marginTop: 3 }} />
            <span>Acepto los términos, la documentación del lote y confirmo que mi KYC está vigente.</span>
          </label>
        </div>
      )}

      {step === 3 && (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ width: 72, height: 72, borderRadius: 999, background: 'var(--green-50)', color: 'var(--green-800)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
            <Icon.check size={32} />
          </div>
          <div className="display" style={{ fontSize: 22, fontWeight: 600, marginTop: 18 }}>¡Inversión confirmada!</div>
          <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 6 }}>Recibiste {tokens.toLocaleString()} BYC en tu wallet interna.</div>
          <div style={{ padding: 16, background: 'var(--bg-sand)', borderRadius: 10, marginTop: 20, textAlign: 'left' }}>
            <div className="mono" style={{ fontSize: 11, color: 'var(--ink-4)' }}>Comprobante</div>
            <div className="mono" style={{ fontSize: 12, marginTop: 6 }}>tx: 0xc81772{Math.random().toString(16).slice(2, 6)}...f1c</div>
            <div className="mono" style={{ fontSize: 12 }}>fecha: 26-05-2026 14:38 UTC-3</div>
            <div className="mono" style={{ fontSize: 12 }}>monto: USD {amount.toLocaleString()} → {tokens.toLocaleString()} BYC</div>
            <div className="mono" style={{ fontSize: 12 }}>lote: {l.id}</div>
          </div>
        </div>
      )}
    </Modal>
  );
}

// ============== INVESTOR SIMULATOR ==============
function InvestorSimulator() {
  return (
    <div>
      <SectionHeader eyebrow="Simulador avanzado" title="Proyectá tu inversión" sub="Ajustá variables y compará escenarios. Las proyecciones son estimativas." />
      <SimulatorWidget />
    </div>
  );
}

// ============== INVESTOR LIQUIDATIONS ==============
function InvestorLiquidations() {
  const inv = MOCK.inversorActual;
  return (
    <div>
      <SectionHeader eyebrow="Cobros" title="Mis liquidaciones" sub="Historial completo de pagos recibidos y por recibir" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 18 }}>
        <KPI label="Total cobrado" value="$4.960" delta={18.2} valueColor="var(--green-800)" />
        <KPI label="Próximo cobro" value="$4.090" sub="04 jun · BYC-005" />
        <KPI label="Pendiente ciclo" value="$23.330" sub="2 lotes activos" />
        <KPI label="Rentabilidad real" value="+10,6%" valueColor="var(--green-800)" />
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>Fecha</th><th>Lote</th><th>Tokens</th><th>Capital</th><th>Ganancia bruta</th><th>Comisión</th><th>Impuestos</th><th>Neto</th><th>Estado</th><th>Comprobante</th></tr></thead>
          <tbody>
            <tr style={{ background: '#F8FAFC' }}>
              <td className="mono">04/06/2026</td>
              <td>BYC-005</td>
              <td className="mono">400</td>
              <td className="mono">$4.000</td>
              <td className="mono" style={{ color: 'var(--green-700)' }}>+$116</td>
              <td className="mono">−$17</td>
              <td className="mono">−$9</td>
              <td className="mono" style={{ fontWeight: 600 }}>$4.090</td>
              <td><span className="badge badge-gold">Próxima</span></td>
              <td>—</td>
            </tr>
            {inv.liquidaciones.map((l, i) => (
              <tr key={i}>
                <td className="mono">{fmt.date(l.date)}</td>
                <td>{l.lote}</td>
                <td className="mono">{[180, 305][i]}</td>
                <td className="mono">${[1800, 3050][i].toLocaleString()}</td>
                <td className="mono" style={{ color: 'var(--green-700)' }}>+${[50, 95][i]}</td>
                <td className="mono">−${[7, 14][i]}</td>
                <td className="mono">−${[3, 11][i]}</td>
                <td className="mono" style={{ fontWeight: 600 }}>${l.amount.toLocaleString()}</td>
                <td><span className="badge badge-green">{l.status}</span></td>
                <td><button className="btn btn-ghost btn-sm"><Icon.download size={12}/></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============== INVESTOR REPORTS ==============
function InvestorReports() {
  return (
    <div>
      <SectionHeader eyebrow="Reporte mensual de inversor" title="Mayo 2026" sub="Tomás Iglesias · ID I-007" actions={<><button className="btn btn-secondary"><Icon.send size={14}/> Enviar por email</button><button className="btn btn-primary"><Icon.download size={14}/> Descargar PDF</button></>} />

      <div className="card card-pad-lg" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div>
          <div className="h-eyebrow">Resumen ejecutivo</div>
          <div style={{ fontSize: 15, color: 'var(--ink-2)', marginTop: 8, lineHeight: 1.7 }}>
            Tu cartera cerró mayo con un valor estimado de USD 27.420, un 10,6 % por encima del capital invertido. El Lote BYC-005 finalizó su ciclo y será liquidado el 4 de junio. Los Lotes BYC-001 y BYC-003 mantienen progreso operativo dentro de lo proyectado, con ADG promedio de 1,45 kg/día. Sin alertas críticas durante el período.
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {[
            ['Capital invertido', '$24.800'],
            ['Valor actual', '$27.420'],
            ['Variación mensual', '+1,4%'],
            ['Próximo cobro', '$4.090'],
          ].map(([k, v], i) => (
            <div key={i} style={{ padding: 14, background: 'var(--bg-sand)', borderRadius: 10 }}>
              <div style={{ fontSize: 11, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.06em' }}>{k}</div>
              <div className="display mono" style={{ fontSize: 20, fontWeight: 600, marginTop: 4 }}>{v}</div>
            </div>
          ))}
        </div>

        <div>
          <div className="h-eyebrow">Evolución por lote (mayo)</div>
          <div className="ph-img" style={{ height: 240, marginTop: 10 }}>GRÁFICO MULTI-LÍNEA · evolución por lote</div>
        </div>

        <div>
          <div className="h-eyebrow">Comentario del operador</div>
          <div style={{ marginTop: 10, padding: 16, background: 'var(--bg-sand)', borderRadius: 10, fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.7 }}>
            "Mayo cerró con buen ritmo productivo en los lotes activos. El BYC-001 alcanzó los 348 kg promedio con conversión 6,4 — por encima de la curva objetivo. El BYC-003 muestra leve atraso en el corral C-12 que estamos corrigiendo con ajuste nutricional. Sanidad sin novedades."
            <div style={{ marginTop: 10, fontSize: 12, color: 'var(--ink-3)' }}>— Mauro Quiroga · Operador responsable · Feedlot Córdoba Norte</div>
          </div>
        </div>

        <div>
          <div className="h-eyebrow">Comentario del agente IA</div>
          <div style={{ marginTop: 10, padding: 16, background: '#00A878', color: '#fff', borderRadius: 10, fontSize: 13.5, lineHeight: 1.7 }}>
            <strong style={{ color: '#38BDF8' }}>AgroAI · análisis predictivo</strong><br/>
            Tu cartera está alineada con el escenario base. El precio internacional de la carne se mantuvo estable y el costo del maíz acumula un +11 % YTD — riesgo monitoreado. Recomendación: considerá reinvertir el resultado de BYC-005 en BYC-006, una oportunidad similar en fondeo. Probabilidad de cumplir rentabilidad objetivo: 78 %.
          </div>
        </div>
      </div>
    </div>
  );
}

function InvestorDocs() {
  return (
    <div>
      <SectionHeader eyebrow="Repositorio personal" title="Documentos" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {[
          { t: 'Contrato suscripción BYC-001', d: '14/02/2026', tipo: 'Contrato' },
          { t: 'Contrato suscripción BYC-003', d: '20/01/2026', tipo: 'Contrato' },
          { t: 'Comprobante liquidación abril', d: '22/04/2026', tipo: 'Comprobante' },
          { t: 'Comprobante liquidación enero', d: '18/01/2026', tipo: 'Comprobante' },
          { t: 'Certificado KYC', d: '12/01/2026', tipo: 'KYC' },
          { t: 'Reporte mensual abril 2026', d: '03/05/2026', tipo: 'Reporte' },
          { t: 'Reporte mensual marzo 2026', d: '02/04/2026', tipo: 'Reporte' },
          { t: 'Términos y condiciones', d: '12/01/2026', tipo: 'Legal' },
          { t: 'Whitepaper BYC v2', d: '01/01/2026', tipo: 'Tech' },
        ].map((d, i) => (
          <div key={i} className="card card-pad" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 38, height: 48, background: 'var(--bg-sand)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-3)' }}><Icon.doc size={18}/></div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.t}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{d.d} · <span className="badge badge-gray">{d.tipo}</span></div>
            </div>
            <button className="btn btn-ghost btn-sm"><Icon.download size={14}/></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function InvestorProfile() {
  return (
    <div>
      <SectionHeader eyebrow="Mi cuenta" title="Perfil de inversor" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 14 }}>
        <div className="card card-pad-lg" style={{ textAlign: 'center' }}>
          <div style={{ width: 80, height: 80, borderRadius: 999, background: 'var(--green-800)', color: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 600, margin: '0 auto' }}>TI</div>
          <div className="display" style={{ fontSize: 18, fontWeight: 600, marginTop: 14 }}>Tomás Iglesias</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>I-007 · Inversor pequeño</div>
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span className="badge badge-green">KYC aprobado</span>
            <span className="badge badge-gray">Perfil moderado</span>
          </div>
        </div>
        <div className="card card-pad-lg">
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Información personal</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 14 }}>
            {[
              ['Email', 'tomas.iglesias@gmail.com'],
              ['Teléfono', '+54 9 11 5555-4422'],
              ['País', 'Argentina'],
              ['Documento', 'DNI 38.512.844'],
              ['Banco', 'Banco Galicia · CBU 007…'],
              ['Wallet BYC', '0x9e23aa…b412'],
              ['Cuenta creada', '12 ene 2026'],
              ['MFA', 'Activado · App'],
            ].map(([k, v], i) => (
              <div key={i}>
                <div style={{ fontSize: 11, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.06em' }}>{k}</div>
                <div style={{ fontSize: 13.5, fontWeight: 500, marginTop: 3 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  InvestorDashboard, OpportunitiesScreen, OpportunityDetail, InvestmentWizard,
  InvestorSimulator, InvestorLiquidations, InvestorReports, InvestorDocs, InvestorProfile,
});
