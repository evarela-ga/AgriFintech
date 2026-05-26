// Admin extra screens: Lotes detail, Tokenization, Digital Passport, Liquidations,
// Investors, Finance, Exports, Traceability, Alerts, Audit, Reports, Animals, Feedlots, Config.

// ============== LOTES ==============
function LotesScreen({ onOpenLote }) {
  const [filter, setFilter] = useState('all');
  const filtered = MOCK.lotes.filter(l => filter === 'all' ? true : l.stage === filter);
  return (
    <div>
      <SectionHeader
        eyebrow="Activos productivos"
        title="Lotes ganaderos"
        sub="Gestioná la cartera completa de lotes. Cada lote es un activo invertible con trazabilidad propia."
        actions={
          <>
            <button className="btn btn-secondary"><Icon.download size={14} /> Exportar</button>
            <button className="btn btn-primary"><Icon.plus size={14} /> Crear lote</button>
          </>
        }
      />

      <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
        {[
          { id: 'all', l: 'Todos' }, { id: 'fondeo', l: 'En fondeo' },
          { id: 'engorde', l: 'En engorde' }, { id: 'terminado', l: 'Terminados' },
          { id: 'liquidacion', l: 'En liquidación' },
        ].map(t => (
          <button key={t.id} className={`btn btn-sm ${filter === t.id ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter(t.id)}>{t.l}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {filtered.map(l => (
          <div key={l.id} className="card card-pad" style={{ cursor: 'pointer' }} onClick={() => onOpenLote && onOpenLote(l.id)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)' }}>{l.id} · {l.breed}</div>
                <div className="display" style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>{l.name}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}><Icon.pin size={11} /> {l.feedlot}</div>
              </div>
              <LoteStatusBadge stage={l.stage} status={l.status} />
            </div>
            <div className="ph-img" style={{ height: 90 }}>{l.breed.toUpperCase()} · {l.head} cab</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 14 }}>
              <Mini label="Cabezas" value={l.head} />
              <Mini label="Peso actual" value={`${l.weightCurrent}kg`} />
              <Mini label="ADG" value={l.adg || '—'} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontSize: 12 }}>
              <span style={{ color: 'var(--ink-3)' }}>Rent. proj.</span>
              <span className="mono" style={{ color: 'var(--green-800)', fontWeight: 600 }}>{l.yieldTarget}%</span>
            </div>
            <div className="progress-track" style={{ marginTop: 6 }}><div className="progress-fill" style={{ width: `${l.fundingProgress}%` }} /></div>
            <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)', marginTop: 4 }}>Fondeo: {l.fundingProgress}% · {fmt.usdK(l.raisedUSD)}/{fmt.usdK(l.budgetUSD)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Mini({ label, value }) {
  return (
    <div style={{ padding: 8, background: 'var(--bg-sand)', borderRadius: 8 }}>
      <div style={{ fontSize: 10, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.06em' }}>{label}</div>
      <div className="mono" style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>{value}</div>
    </div>
  );
}

// ============== TOKENIZATION ==============
function TokenizationScreen() {
  return (
    <div>
      <SectionHeader
        eyebrow="Activos digitales"
        title="Tokenización de lotes"
        sub="Cada lote se fracciona en unidades digitales. Smart contracts simulados sobre red EVM compatible."
        actions={<><button className="btn btn-secondary"><Icon.download size={14} /> Auditoría on-chain</button><button className="btn btn-primary"><Icon.plus size={14} /> Tokenizar lote</button></>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 18 }}>
        <KPI label="Tokens emitidos" value="276.000" sub="BYC · ERC-1155" icon={<Icon.token size={15} />} />
        <KPI label="Tokens vendidos" value="241.090" sub="87,3 % del total" icon={<Icon.check size={15} />} valueColor="var(--green-800)" />
        <KPI label="Tokens disponibles" value="34.910" sub="USD 349k" icon={<Icon.spark size={15} />} />
        <KPI label="Valor liquidativo" value="USD 11,18" sub="Por token (NAV)" delta={11.8} icon={<Icon.dollar size={15} />} />
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--line)' }}>
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Tokens emitidos por lote</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>Cada token = USD 10 al precio inicial</div>
        </div>
        <table className="tbl">
          <thead><tr>
            <th>Token / Lote</th><th>Smart contract</th><th>Blockchain</th><th>Emitidos</th><th>Vendidos</th><th>Disponibles</th><th>Precio inicial</th><th>NAV actual</th><th>Estado</th>
          </tr></thead>
          <tbody>
            {MOCK.lotes.map(l => (
              <tr key={l.id} className="row-hover">
                <td>
                  <div style={{ fontWeight: 600 }}>BYC-{l.id.split('-')[1]}</div>
                  <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)' }}>{l.name}</div>
                </td>
                <td className="mono" style={{ fontSize: 11.5 }}>0x{l.id.toLowerCase().replace('-','')}…f1c</td>
                <td><span className="badge badge-gray">EVM testnet</span></td>
                <td className="mono">{l.tokens.total.toLocaleString()}</td>
                <td className="mono">{l.tokens.sold.toLocaleString()}</td>
                <td className="mono">{(l.tokens.total - l.tokens.sold).toLocaleString()}</td>
                <td className="mono">${l.tokens.priceUSD}</td>
                <td className="mono" style={{ color: l.yieldReal > 0 ? 'var(--green-700)' : 'var(--ink-3)', fontWeight: 600 }}>
                  ${(l.tokens.priceUSD * (1 + (l.yieldReal || 0) / 100)).toFixed(2)}
                </td>
                <td><span className={`badge ${l.stage === 'fondeo' ? 'badge-gold' : 'badge-green'}`}>{l.stage === 'fondeo' ? 'En emisión' : 'Activo'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 14 }}>
        <div className="card card-pad-lg">
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Términos económicos del token</div>
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              ['Activo subyacente', 'Ciclo de engorde bovino · contrato fiduciario'],
              ['Valor inicial', 'USD 10 por token'],
              ['Comisión de gestión', '1,5 % anual sobre capital'],
              ['Performance fee', '20 % sobre ganancia distribuible'],
              ['Liquidación', 'Al cierre de ciclo (USD)'],
              ['Custodia', 'Custodio institucional regulado'],
              ['Lock-up', 'Hasta cierre del lote'],
              ['Reportes', 'Mensuales + on-demand'],
            ].map(([k, v], i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 7 ? '1px solid var(--line-soft)' : 'none' }}>
                <span style={{ color: 'var(--ink-3)', fontSize: 13 }}>{k}</span>
                <span style={{ fontWeight: 500, fontSize: 13 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card card-pad-lg">
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Últimas transacciones</div>
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { type: 'Compra', who: 'Fideicomiso Pampa Verde', amt: '+4.200 BYC', lote: 'BYC-002', hash: '0x9e2…3aa' },
              { type: 'Compra', who: 'Grupo Inversor Litoral', amt: '+1.800 BYC', lote: 'BYC-002', hash: '0x6d4…85f' },
              { type: 'Liquidación', who: 'Sistema', amt: '−26.800 BYC', lote: 'BYC-005', hash: '0xd9b…231' },
              { type: 'Compra', who: 'María E. Sosa', amt: '+800 BYC', lote: 'BYC-006', hash: '0x2c3…9b1' },
              { type: 'Compra', who: 'Tomás Iglesias', amt: '+400 BYC', lote: 'BYC-006', hash: '0x8a2…f1c' },
            ].map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: i < 4 ? '1px solid var(--line-soft)' : 'none' }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: t.type === 'Compra' ? 'var(--green-50)' : 'var(--bg-sand)', color: t.type === 'Compra' ? 'var(--green-800)' : 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {t.type === 'Compra' ? <Icon.arrowUp size={13} /> : <Icon.arrowDown size={13} />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 500 }}>{t.who}</div>
                  <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)' }}>{t.lote} · {t.hash}</div>
                </div>
                <div className="mono" style={{ fontSize: 12.5, fontWeight: 600, color: t.type === 'Compra' ? 'var(--green-700)' : 'var(--ink-2)' }}>{t.amt}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============== DIGITAL PASSPORT ==============
function DigitalPassport({ loteId = 'BYC-001' }) {
  const l = MOCK.lotes.find(x => x.id === loteId) || MOCK.lotes[0];
  return (
    <div>
      <SectionHeader
        eyebrow="Pasaporte Digital del Activo"
        title={l.name}
        sub={`${l.id} · ${l.head} cabezas · ${l.feedlot} · Hash maestro 0x44a…ff0`}
        actions={<><button className="btn btn-secondary"><Icon.download size={14} /> Exportar PDF</button><button className="btn btn-primary"><Icon.shield size={14} /> Verificar on-chain</button></>}
      />

      {/* Header card */}
      <div className="card" style={{ padding: 24, background: 'linear-gradient(140deg, #F8FAFC 0%, #EEF2F7 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: -40, top: -40, width: 200, height: 200, background: 'radial-gradient(circle, rgba(245,165,36,.18), transparent 70%)' }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 20, position: 'relative' }}>
          <div>
            <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--ink-4)' }}>Estado</div>
            <div style={{ marginTop: 8 }}><LoteStatusBadge stage={l.stage} status={l.status} /></div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 14 }}>Ciclo: {fmt.date(l.startDate)} → {fmt.date(l.closeDate)}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--ink-4)' }}>Peso</div>
            <div className="display" style={{ fontSize: 24, fontWeight: 600, marginTop: 6 }} className="mono">{l.weightCurrent} kg</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>Objetivo: {l.weightTarget} kg</div>
          </div>
          <div>
            <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--ink-4)' }}>Rendimiento</div>
            <div className="display mono" style={{ fontSize: 24, fontWeight: 600, marginTop: 6, color: 'var(--green-800)' }}>{l.yieldTarget}%</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>Real parcial: {l.yieldReal || 0}%</div>
          </div>
          <div>
            <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--ink-4)' }}>Token</div>
            <div className="display mono" style={{ fontSize: 24, fontWeight: 600, marginTop: 6 }}>BYC-{l.id.split('-')[1]}</div>
            <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{l.tokens.sold.toLocaleString()} / {l.tokens.total.toLocaleString()} BYC</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 14, marginTop: 14 }}>
        {/* Timeline */}
        <div className="card card-pad-lg">
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Trazabilidad blockchain</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 18 }}>Cada evento queda registrado con hash criptográfico firmado.</div>
          <div style={{ position: 'relative', paddingLeft: 30 }}>
            <div style={{ position: 'absolute', left: 11, top: 6, bottom: 6, width: 2, background: 'var(--line)' }} />
            {MOCK.trazabilidad.map((e, i) => {
              const isPending = e.status === 'Pendiente';
              const isCurrent = e.status === 'En curso';
              return (
                <div key={i} style={{ position: 'relative', marginBottom: 18 }}>
                  <div style={{
                    position: 'absolute', left: -29, top: 2, width: 24, height: 24, borderRadius: 999,
                    background: isPending ? '#fff' : isCurrent ? 'var(--gold)' : 'var(--green-700)',
                    color: '#fff',
                    border: isPending ? '1.5px solid var(--line)' : 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: isCurrent ? '0 0 0 3px rgba(245,165,36,.25)' : 'none',
                  }}>
                    {isPending ? <span style={{ color: 'var(--ink-4)', fontSize: 12 }}>•</span> : <Icon.check size={12} />}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--ink)' }}>{e.label}</div>
                        {!isPending && <span className={`badge ${isCurrent ? 'badge-gold' : 'badge-green'}`}>{e.status}</span>}
                        {isPending && <span className="badge badge-gray">Pendiente</span>}
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 4 }}>{e.detail}</div>
                      <div style={{ display: 'flex', gap: 14, marginTop: 6, fontSize: 11, color: 'var(--ink-4)' }}>
                        <span><Icon.user size={11} /> {e.actor}</span>
                        <span className="mono"><Icon.hash size={11} /> {e.hash}</span>
                      </div>
                    </div>
                    <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{fmt.date(e.date)}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Side info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card card-pad">
            <div className="display" style={{ fontSize: 14, fontWeight: 600 }}>Animales</div>
            <div className="ph-img" style={{ height: 130, marginTop: 10 }}>FOTO DRON · CORRALES C04-C08</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 12 }}>
              <Mini label="Total cabezas" value={l.head} />
              <Mini label="Raza" value={l.breed} />
              <Mini label="ADG" value={`${l.adg} kg/d`} />
              <Mini label="FCR" value={l.fcr} />
              <Mini label="Mortandad" value={`${l.mortality}%`} />
              <Mini label="Sanidad" value="Óptimo" />
            </div>
          </div>
          <div className="card card-pad">
            <div className="display" style={{ fontSize: 14, fontWeight: 600 }}>Documentación</div>
            <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                'Contrato fiduciario · 14/02/2026',
                'DTe ingreso 184523 · 15/02',
                'Plan sanitario certificado',
                'Auditoría operativa · 20/05',
                'Whitepaper del token',
                'Manifiesto faena (pendiente)',
              ].map((d, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: i < 5 ? '1px solid var(--line-soft)' : 'none', fontSize: 12.5 }}>
                  <Icon.doc size={13} /> <span style={{ flex: 1 }}>{d}</span> <Icon.download size={12} />
                </div>
              ))}
            </div>
          </div>
          <div className="card card-pad" style={{ background: 'var(--petrol)', color: '#fff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icon.shield size={16} />
              <div className="display" style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>Verificación on-chain</div>
            </div>
            <div className="mono" style={{ fontSize: 11, color: '#cfd8de', marginTop: 10, lineHeight: 1.6 }}>
              chain: EVM-testnet<br/>
              contract: 0x44a…ff0<br/>
              events: 11 verified<br/>
              last sync: 14:38:22 UTC
            </div>
            <button className="btn btn-gold btn-sm" style={{ marginTop: 12, width: '100%' }}>Ver explorer</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============== LIQUIDATIONS ==============
function LiquidationsScreen() {
  return (
    <div>
      <SectionHeader
        eyebrow="Finanzas · Distribución"
        title="Liquidaciones"
        sub="Gestión del ciclo de pago a inversores. Distribución proporcional según tokens."
        actions={<><button className="btn btn-secondary"><Icon.download size={14} /> Exportar</button><button className="btn btn-primary"><Icon.plus size={14} /> Nueva liquidación</button></>}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 18 }}>
        <KPI label="Pendientes" value="2" sub="USD 374k a distribuir" icon={<Icon.dollar size={15} />} valueColor="var(--gold)" />
        <KPI label="Aprobadas" value="1" sub="BYC-005 · esperando pago" icon={<Icon.check size={15} />} />
        <KPI label="Pagadas (YTD)" value="USD 1,24M" delta={28.6} sub="14 ciclos completados" valueColor="var(--green-800)" />
        <KPI label="Próxima liquidación" value="4 jun" sub="BYC-005 · 33 inversores" icon={<Icon.send size={15} />} />
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr>
            <th>Liquidación</th><th>Lote</th><th>Capital devuelto</th><th>Ganancia</th><th>Comisión</th><th>Impuestos</th><th>Neto</th><th>Inversores</th><th>Estado</th><th></th>
          </tr></thead>
          <tbody>
            {[
              { id: 'LIQ-2026-014', lote: 'BYC-005', cap: 268000, gain: 54672, com: 8200, tax: 4920, status: 'Aprobada', n: 33 },
              { id: 'LIQ-2026-013', lote: 'BYC-004', cap: 372000, gain: 70308, com: 11160, tax: 6325, status: 'Pendiente aprobación', n: 41 },
              { id: 'LIQ-2026-012', lote: 'BYC-099', cap: 198000, gain: 36234, com: 5940, tax: 3260, status: 'Pagada', n: 28 },
              { id: 'LIQ-2026-011', lote: 'BYC-088', cap: 156000, gain: 28080, com: 4680, tax: 2527, status: 'Pagada', n: 22 },
              { id: 'LIQ-2026-010', lote: 'BYC-077', cap: 312000, gain: 64584, com: 9360, tax: 5810, status: 'Pagada', n: 36 },
            ].map((l, i) => {
              const net = l.cap + l.gain - l.com - l.tax;
              return (
                <tr key={l.id} className="row-hover">
                  <td className="mono">{l.id}</td>
                  <td><span style={{ fontWeight: 600 }}>{l.lote}</span></td>
                  <td className="mono">{fmt.usd(l.cap)}</td>
                  <td className="mono" style={{ color: 'var(--green-700)', fontWeight: 600 }}>+{fmt.usd(l.gain)}</td>
                  <td className="mono">−{fmt.usd(l.com)}</td>
                  <td className="mono">−{fmt.usd(l.tax)}</td>
                  <td className="mono" style={{ fontWeight: 600 }}>{fmt.usd(net)}</td>
                  <td className="mono">{l.n}</td>
                  <td><span className={`badge ${l.status === 'Pagada' ? 'badge-green' : l.status === 'Aprobada' ? 'badge-gold' : 'badge-blue'}`}>{l.status}</span></td>
                  <td><button className="btn btn-ghost btn-sm">Ver <Icon.arrowRight size={12} /></button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="card card-pad mt-4">
        <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Detalle de distribución — LIQ-2026-014 · BYC-005</div>
        <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 14 }}>33 inversores · USD 309.552 netos a distribuir</div>
        <table className="tbl">
          <thead><tr><th>Inversor</th><th>Tokens</th><th>% participación</th><th>Capital invertido</th><th>Ganancia</th><th>Comisión</th><th>Impuestos</th><th>A cobrar</th></tr></thead>
          <tbody>
            {MOCK.inversores.slice(0, 5).map((inv, i) => {
              const tokens = [4000, 2400, 1200, 800, 400][i];
              const pct = tokens / 26800 * 100;
              const cap = tokens * 10;
              const gain = cap * 0.204;
              return (
                <tr key={inv.id}>
                  <td>{inv.name}</td>
                  <td className="mono">{tokens.toLocaleString()}</td>
                  <td className="mono">{pct.toFixed(1)}%</td>
                  <td className="mono">{fmt.usd(cap)}</td>
                  <td className="mono" style={{ color: 'var(--green-700)' }}>+{fmt.usd(gain, 0)}</td>
                  <td className="mono">−{fmt.usd(gain * 0.15, 0)}</td>
                  <td className="mono">−{fmt.usd(gain * 0.09, 0)}</td>
                  <td className="mono" style={{ fontWeight: 600 }}>{fmt.usd(cap + gain * 0.76, 0)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============== INVESTORS ==============
function InvestorsScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Cartera de inversores" title="Inversores"
        sub="128 inversores activos · 14 institucionales · USD 2,4M capital comprometido"
        actions={<><button className="btn btn-secondary"><Icon.filter size={14}/> Filtros</button><button className="btn btn-primary"><Icon.plus size={14}/> Invitar inversor</button></>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 18 }}>
        <KPI label="Total inversores" value="128" delta={8.4} />
        <KPI label="KYC aprobado" value="119" sub="9 pendientes · 0 bloqueados" />
        <KPI label="Ticket promedio" value="USD 18.750" delta={4.1} />
        <KPI label="Retención" value="92%" sub="Recompra de tokens" valueColor="var(--green-800)" />
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>Inversor</th><th>Segmento</th><th>KYC</th><th>Capital</th><th>Rentabilidad</th><th>Lotes</th><th>Estado</th><th></th></tr></thead>
          <tbody>
            {MOCK.inversores.map(i => (
              <tr key={i.id} className="row-hover">
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 999, background: 'var(--bg-sand)', color: 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600 }}>{i.name.split(' ').map(n => n[0]).slice(0,2).join('')}</div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{i.name}</div>
                      <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)' }}>{i.id}</div>
                    </div>
                  </div>
                </td>
                <td><span className="badge badge-gray">{i.segment}</span></td>
                <td><span className={`badge ${i.kyc === 'Aprobado' ? 'badge-green' : 'badge-gold'}`}>{i.kyc}</span></td>
                <td className="mono" style={{ fontWeight: 600 }}>{fmt.usd(i.capital)}</td>
                <td className="mono" style={{ color: 'var(--green-700)', fontWeight: 600 }}>{i.yield ? `+${i.yield}%` : '—'}</td>
                <td className="mono">{i.lotes}</td>
                <td><span className={`badge ${i.status === 'Activo' ? 'badge-green' : 'badge-gold'}`}>{i.status}</span></td>
                <td><button className="btn btn-ghost btn-sm"><Icon.arrowRight size={12}/></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============== FINANCE ==============
function FinanceScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Finanzas consolidadas" title="Estado financiero" sub="Margen operativo 22,6 % · Costo kg producido USD 2,18" actions={<><button className="btn btn-secondary"><Icon.download size={14}/> Excel</button><button className="btn btn-primary"><Icon.doc size={14}/> Reporte</button></>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 18 }}>
        <KPI label="Ingresos proj. (12m)" value="USD 4,18M" delta={14.2} valueColor="var(--green-800)" />
        <KPI label="Costos operativos" value="USD 3,24M" delta={11.6} />
        <KPI label="Margen bruto" value="USD 940k" delta={26.4} valueColor="var(--green-800)" />
        <KPI label="Margen neto" value="USD 568k" delta={31.1} valueColor="var(--green-800)" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
        <div className="card card-pad">
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Flujo de fondos consolidado</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 14 }}>Ingresos vs egresos · USD k</div>
          <BarPair data={MOCK.flujo} height={240} labelKey="mes" keys={[{ key: 'in', color: '#00C896' }, { key: 'out', color: '#102A43' }]} />
        </div>
        <div className="card card-pad">
          <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Estructura de costos</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 18 }}>Distribución últimos 30 días</div>
          {[
            { l: 'Alimento', pct: 54, color: '#00A878' },
            { l: 'Compra hacienda', pct: 22, color: '#102A43' },
            { l: 'Sanidad veterinaria', pct: 8, color: '#F5A524' },
            { l: 'Personal', pct: 9, color: '#00C896' },
            { l: 'Logística', pct: 4, color: '#8A8F95' },
            { l: 'Mantenimiento', pct: 3, color: '#5A6168' },
          ].map((s, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
                <span><span style={{ display: 'inline-block', width: 8, height: 8, background: s.color, borderRadius: 2, marginRight: 8 }} />{s.l}</span>
                <span className="mono">{s.pct}%</span>
              </div>
              <div className="progress-track" style={{ marginTop: 4 }}><div className="progress-fill" style={{ width: `${s.pct}%`, background: s.color }} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============== EXPORTS ==============
function ExportsScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Comercio exterior" title="Exportaciones"
        sub="5 destinos activos · UE, China, Brasil, Chile, Medio Oriente"
        actions={<><button className="btn btn-secondary"><Icon.globe size={14}/> Marketplace internacional</button><button className="btn btn-primary"><Icon.plus size={14}/> Nueva operación</button></>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 18 }}>
        <KPI label="Operaciones activas" value="4" />
        <KPI label="Volumen comprometido" value="330 ton" delta={18.2} />
        <KPI label="USD/kg promedio" value="$7,28" delta={4.2} valueColor="var(--green-800)" />
        <KPI label="Cobrado YTD" value="USD 1,86M" delta={22.4} />
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>Destino</th><th>Frigorífico</th><th>Volumen (ton)</th><th>USD/kg</th><th>Fecha cobro</th><th>Estado</th><th>Documentación</th></tr></thead>
          <tbody>
            {MOCK.exportaciones.map((e, i) => (
              <tr key={i} className="row-hover">
                <td><span style={{ fontWeight: 600 }}>{e.dest}</span></td>
                <td>{e.frigorifico}</td>
                <td className="mono">{e.vol}</td>
                <td className="mono">${e.kgUSD.toFixed(2)}</td>
                <td className="mono">{fmt.date(e.fecha)}</td>
                <td><span className={`badge ${e.estado === 'Cobrado' ? 'badge-green' : e.estado === 'Embarcado' ? 'badge-blue' : e.estado === 'Documentado' ? 'badge-gold' : 'badge-gray'}`}>{e.estado}</span></td>
                <td><div style={{ display: 'flex', gap: 4 }}><span className="badge badge-green"><Icon.check size={10}/></span><span className="badge badge-green"><Icon.check size={10}/></span><span className="badge badge-gold">⋯</span></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============== TRACEABILITY (consolidated) ==============
function TraceabilityScreen() {
  return <DigitalPassport />;
}

// ============== ALERTS / AUDIT / REPORTS ==============
function AlertsScreen() {
  const alerts = [
    { t: 'Crítica', i: 'alert', title: 'Desvío de peso BYC-003', desc: 'Atraso de 6 días vs curva objetivo en corral C-12.', when: 'Hace 12 min', color: 'badge-red', icon: 'alert' },
    { t: 'Alta', i: 'flame', title: 'Suba 11 % costo del maíz', desc: 'Proveedor central informó nueva referencia. Impacto en lotes 002, 006.', when: 'Hace 1 h', color: 'badge-gold' },
    { t: 'Operativa', i: 'wrench', title: 'OT-235 vencida', desc: 'Sensor temperatura silo 3 sin reemplazar. Riesgo en BYC-002.', when: 'Hace 2 h', color: 'badge-red' },
    { t: 'Sanitaria', i: 'pill', title: '3 animales con observación', desc: 'Corral C-08, lote BYC-001. Veterinario ya notificado.', when: 'Hace 3 h', color: 'badge-gold' },
    { t: 'Compliance', i: 'doc', title: 'KYC pendiente · 9 inversores', desc: 'Documentación incompleta. Se enviaron recordatorios.', when: 'Hoy 09:12', color: 'badge-blue' },
    { t: 'Liquidez', i: 'dollar', title: 'Liquidación BYC-005 lista', desc: 'Frigorífico cobró 86 %. Aprobar distribución a 33 inversores.', when: 'Ayer', color: 'badge-green' },
  ];
  return (
    <div>
      <SectionHeader eyebrow="Centro de alertas" title="Alertas activas" sub="6 alertas detectadas · 2 críticas · monitor 24/7" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {alerts.map((a, i) => {
          const II = Icon[a.icon || a.i] || Icon.alert;
          return (
            <div key={i} className="card" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--bg-sand)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-2)' }}><II size={18} /></div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className={`badge ${a.color}`}>{a.t}</span>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{a.title}</span>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 4 }}>{a.desc}</div>
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-4)' }}>{a.when}</div>
              <button className="btn btn-secondary btn-sm">Atender</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AuditScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Auditoría" title="Log de eventos" sub="Trazabilidad completa de cambios y validaciones del sistema." actions={<button className="btn btn-secondary"><Icon.download size={14}/> Exportar log</button>} />
      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>Fecha y hora</th><th>Usuario</th><th>Módulo</th><th>Acción</th><th>Evidencia</th><th>Validación</th></tr></thead>
          <tbody>
            {[
              { d: '26/05 14:38', u: 'A. Galarza', m: 'Liquidaciones', a: 'Aprobó LIQ-2026-014', e: '0xd9b…231', v: 'Validada' },
              { d: '26/05 12:14', u: 'M. Quiroga', m: 'Pesadas', a: 'Registró pesada BYC-001 (348 kg avg)', e: 'CSV-base.pdf', v: 'Validada' },
              { d: '26/05 10:42', u: 'Sistema', m: 'AgroAI', a: 'Generó recomendación: Replicar BYC-001', e: 'AI-ref-991', v: 'Auto-validada' },
              { d: '26/05 09:18', u: 'J. Romero', m: 'Mantenimiento', a: 'Cerró OT-228', e: '3 fotos adjuntas', v: 'Validada' },
              { d: '25/05 18:02', u: 'Dr. Aguirre', m: 'Sanidad', a: 'Aplicó plan sanitario a 320 cabezas', e: 'Cert-SENASA', v: 'Validada' },
              { d: '25/05 16:30', u: 'A. Galarza', m: 'Oportunidades', a: 'Publicó oportunidad BYC-006', e: 'Whitepaper-v2', v: 'Validada' },
              { d: '25/05 14:00', u: 'Sistema', m: 'Tokenización', a: 'Mint 33.000 BYC para BYC-006', e: '0xc81…772', v: 'On-chain' },
            ].map((r, i) => (
              <tr key={i} className="row-hover">
                <td className="mono">{r.d}</td>
                <td>{r.u}</td>
                <td><span className="badge badge-gray">{r.m}</span></td>
                <td>{r.a}</td>
                <td className="mono" style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>{r.e}</td>
                <td><span className="badge badge-green"><Icon.check size={10}/> {r.v}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ReportsScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Reportes" title="Generador de reportes" sub="Plantillas y reportes a medida para inversores, auditores y socios." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {[
          { t: 'Reporte mensual para inversor', d: 'Estado de cuenta, evolución de lotes, próximos hitos.', who: 'Inversores', icon: 'user' },
          { t: 'Reporte ejecutivo', d: 'KPIs consolidados, decisiones tomadas, escenarios.', who: 'Directorio', icon: 'dashboard' },
          { t: 'Auditoría operativa', d: 'Logs, validaciones, evidencias por lote.', who: 'Auditores', icon: 'shield' },
          { t: 'Sensibilidad financiera', d: 'Escenarios pesimista / base / optimista por lote.', who: 'CFO', icon: 'trend' },
          { t: 'Estado sanitario', d: 'Indicadores por corral, planes aplicados, anomalías.', who: 'Vet. responsable', icon: 'pill' },
          { t: 'Reporte regulatorio', d: 'Cumplimiento SENASA + tributario + compliance.', who: 'Legal', icon: 'doc' },
        ].map((r, i) => {
          const II = Icon[r.icon];
          return (
            <div key={i} className="card card-pad" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--green-50)', color: 'var(--green-800)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><II size={16} /></div>
              <div className="display" style={{ fontSize: 15, fontWeight: 600, marginTop: 14 }}>{r.t}</div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 6, flex: 1 }}>{r.d}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 10 }}>Para: {r.who}</div>
              <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
                <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}>Vista previa</button>
                <button className="btn btn-primary btn-sm" style={{ flex: 1 }}><Icon.download size={12}/> Generar</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============== ANIMALS ==============
function AnimalsScreen() {
  const rows = Array.from({ length: 14 }).map((_, i) => ({
    id: `AR-${(385100 + i).toString()}`,
    carav: `0${1247 + i}`,
    breed: ['Angus', 'Hereford', 'Brangus'][i % 3],
    origin: ['El Yacaré', 'San Camilo', 'La Tradición'][i % 3],
    peso: 240 + (i * 7) % 110,
    pesoIni: 230,
    estado: i === 4 ? 'Observación' : 'Óptimo',
    lote: ['BYC-001','BYC-003','BYC-001','BYC-004','BYC-001'][i % 5],
    adg: (1.3 + (i % 4) * 0.08).toFixed(2),
  }));
  return (
    <div>
      <SectionHeader eyebrow="Inventario individual" title="Animales" sub="1.250 animales activos · trazables uno por uno" actions={<><button className="btn btn-secondary"><Icon.filter size={14}/> Filtros</button><button className="btn btn-primary"><Icon.plus size={14}/> Alta de animales</button></>} />
      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>ID</th><th>Caravana</th><th>Raza</th><th>Origen</th><th>Peso inicial</th><th>Peso actual</th><th>ADG</th><th>Lote</th><th>Estado</th></tr></thead>
          <tbody>{rows.map(r => (
            <tr key={r.id} className="row-hover">
              <td className="mono">{r.id}</td>
              <td className="mono">{r.carav}</td>
              <td>{r.breed}</td>
              <td>{r.origin}</td>
              <td className="mono">{r.pesoIni} kg</td>
              <td className="mono">{r.peso} kg</td>
              <td className="mono">{r.adg}</td>
              <td className="mono">{r.lote}</td>
              <td><span className={`badge ${r.estado === 'Óptimo' ? 'badge-green' : 'badge-gold'}`}>{r.estado}</span></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

function FeedlotsScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Establecimientos" title="Feedlots" sub="3 feedlots operativos · 4.500 cabezas de capacidad total" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {MOCK.feedlots.map(f => (
          <div key={f.id} className="card card-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div className="display" style={{ fontSize: 16, fontWeight: 600 }}>{f.name}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)' }}><Icon.pin size={11}/> {f.location}</div>
              </div>
              <span className="badge badge-green">{f.status}</span>
            </div>
            <div className="ph-img" style={{ height: 110, marginTop: 12 }}>VISTA AÉREA · {f.id}</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 14 }}>
              <Mini label="Capacidad" value={f.capacity.toLocaleString()} />
              <Mini label="Ocupación" value={`${Math.round(f.occupancy/f.capacity*100)}%`} />
              <Mini label="Lotes" value={f.lotes} />
              <Mini label="Sanidad" value={`${f.sanidad}%`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Opportunities (admin view)
function OpportunitiesAdminScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Marketplace" title="Oportunidades de inversión" sub="Lotes en fondeo · marketplace público y privado" actions={<button className="btn btn-primary"><Icon.plus size={14}/> Publicar oportunidad</button>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {MOCK.oportunidades.map(l => (
          <div key={l.id} className="card card-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)' }}>{l.id}</div>
              <span className="badge badge-gold">En fondeo</span>
            </div>
            <div className="display" style={{ fontSize: 17, fontWeight: 600, marginTop: 6 }}>{l.name}</div>
            <div className="ph-img" style={{ height: 110, marginTop: 12 }}>{l.feedlot}</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 12 }}>
              <Mini label="Cabezas" value={l.head} />
              <Mini label="Plazo" value="~ 6 meses" />
              <Mini label="Rent. objetivo" value={`${l.yieldTarget}%`} />
              <Mini label="Riesgo" value={l.risk} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginTop: 14 }}>
              <span style={{ color: 'var(--ink-3)' }}>{fmt.usdK(l.raisedUSD)} / {fmt.usdK(l.budgetUSD)}</span>
              <span className="mono" style={{ fontWeight: 600 }}>{l.fundingProgress}%</span>
            </div>
            <div className="progress-track" style={{ marginTop: 4 }}><div className="progress-fill gold" style={{ width: `${l.fundingProgress}%` }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ConfigScreen() {
  return (
    <div>
      <SectionHeader eyebrow="Sistema" title="Configuración" sub="Ajustes generales de la plataforma BeefYield Capital" />
      <div className="card card-pad-lg" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {[
          { t: 'Marca y branding', sub: 'Logo, colores, dominio del prototipo', icon: 'sparkle' },
          { t: 'Roles y permisos', sub: '4 roles · 27 permisos · matriz granular', icon: 'shield' },
          { t: 'Integraciones', sub: 'Balanzas Tru-Test · TMR · SENASA · ERP', icon: 'spark' },
          { t: 'Comisiones', sub: '1,5 % gestión · 20 % performance', icon: 'dollar' },
          { t: 'Notificaciones', sub: 'Email, in-app, webhooks', icon: 'bell' },
          { t: 'Blockchain', sub: 'EVM testnet · custodia institucional', icon: 'hash' },
          { t: 'Backups', sub: 'Diario · retención 90 días · S3 + cold', icon: 'doc' },
          { t: 'Seguridad', sub: 'MFA · SSO · log retention · WAF', icon: 'shield' },
        ].map((s, i) => {
          const II = Icon[s.icon];
          return (
            <div key={i} style={{ padding: 16, borderBottom: '1px solid var(--line-soft)', display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--bg-sand)', color: 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><II size={16} /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13.5 }}>{s.t}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{s.sub}</div>
              </div>
              <Icon.chevron size={14} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

Object.assign(window, {
  LotesScreen, TokenizationScreen, DigitalPassport, LiquidationsScreen, InvestorsScreen,
  FinanceScreen, ExportsScreen, TraceabilityScreen, AlertsScreen, AuditScreen,
  ReportsScreen, AnimalsScreen, FeedlotsScreen, OpportunitiesAdminScreen, ConfigScreen, Mini,
});
