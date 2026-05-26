// Landing page + Login + Role selector

function Landing({ go }) {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Nav */}
      <nav className="landing-nav">
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '18px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Logo />
          <div className="hide-mobile" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
            <a style={{ fontSize: 13.5, color: 'var(--ink-2)', textDecoration: 'none', cursor: 'pointer' }} onClick={() => document.getElementById('how').scrollIntoView({behavior:'smooth'})}>Cómo funciona</a>
            <a style={{ fontSize: 13.5, color: 'var(--ink-2)', textDecoration: 'none', cursor: 'pointer' }} onClick={() => document.getElementById('why').scrollIntoView({behavior:'smooth'})}>Por qué invertir</a>
            <a style={{ fontSize: 13.5, color: 'var(--ink-2)', textDecoration: 'none', cursor: 'pointer' }} onClick={() => document.getElementById('tech').scrollIntoView({behavior:'smooth'})}>Tecnología</a>
            <a style={{ fontSize: 13.5, color: 'var(--ink-2)', textDecoration: 'none', cursor: 'pointer' }} onClick={() => document.getElementById('sim').scrollIntoView({behavior:'smooth'})}>Simulador</a>
            <a style={{ fontSize: 13.5, color: 'var(--ink-2)', textDecoration: 'none', cursor: 'pointer' }} onClick={() => document.getElementById('trace').scrollIntoView({behavior:'smooth'})}>Trazabilidad</a>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-ghost" onClick={() => go('login')}>Ingresar</button>
            <button className="btn btn-primary" onClick={() => go('login')}>Solicitar demo</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero-bg" style={{ padding: '72px 32px 0' }}>
        <div className="hero-grid" />
        <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', display: 'grid', gridTemplateColumns: '1.05fr .95fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 12px', borderRadius: 999, border: '1px solid rgba(15,42,77,.10)', background: 'rgba(255,255,255,.8)', backdropFilter: 'blur(8px)', fontSize: 12, color: 'var(--ink-2)', fontWeight: 500 }}>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--green-500)', boxShadow: '0 0 10px rgba(0,200,150,.7)' }} />
              <span className="grad-text" style={{ fontWeight: 600 }}>AgriFintech</span>
              <span style={{ color: 'var(--ink-4)' }}>·</span> Real World Assets <span style={{ color: 'var(--ink-4)' }}>·</span> Tokenized livestock
            </div>
            <h1 className="display" style={{ fontSize: 56, lineHeight: 1.05, margin: '20px 0 0', letterSpacing: '-0.03em', color: 'var(--ink)', textWrap: 'balance' }}>
              Ganadería real convertida en <span className="grad-text">activos digitales trazables</span>.
            </h1>
            <p style={{ fontSize: 17.5, color: 'var(--ink-3)', maxWidth: 560, marginTop: 22, lineHeight: 1.55 }}>
              Una plataforma AgriFintech que permite invertir en ciclos de engorde bovino profesional, con trazabilidad integral, gestión operativa completa, inteligencia artificial y reportes financieros en tiempo real.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 28, flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-lg" onClick={() => go('login')}>
                Explorar plataforma <Icon.arrowRight size={16} />
              </button>
              <button className="btn btn-secondary btn-lg" onClick={() => document.getElementById('sim').scrollIntoView({behavior:'smooth'})}>
                <Icon.calc size={16} /> Simular inversión
              </button>
              <button className="btn btn-ghost btn-lg" onClick={() => go('login')}>
                <Icon.pie size={16} /> Ver dashboard inversor
              </button>
            </div>
            <div style={{ marginTop: 40 }}>
              <BrandRow />
            </div>
          </div>
          <LandingDashboardMockup />
        </div>

        {/* metric bar */}
        <div style={{ maxWidth: 1280, margin: '70px auto 0', position: 'relative' }}>
          <div className="card" style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', borderRadius: 16 }}>
            {[
              { k: '1.250', l: 'Animales en ciclo' },
              { k: 'USD 2,4M', l: 'Capital administrado' },
              { k: '18,4%', l: 'Rentabilidad proyectada' },
              { k: '565k kg', l: 'Carne proyectada' },
              { k: '9', l: 'Lotes activos' },
              { k: '5', l: 'Destinos de exportación' },
            ].map((m, i) => (
              <div key={i} style={{ padding: '20px 22px', borderRight: i < 5 ? '1px solid var(--line-soft)' : 'none' }}>
                <div className="display" style={{ fontSize: 22, fontWeight: 600 }}>{m.k}</div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '.06em', marginTop: 4 }}>{m.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 80 }} />
      </section>

      {/* HOW IT WORKS */}
      <section id="how" style={{ padding: '90px 32px', background: 'var(--bg-card)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="h-eyebrow">Cómo funciona</div>
          <div className="display" style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.02em', marginTop: 6, maxWidth: 720 }}>
            De la tropa al token. Del token al rendimiento.
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20, marginTop: 48 }}>
            {[
              { n: '01', t: 'Origen', d: 'AgroComex origina y selecciona un lote ganadero de calidad. Se documenta procedencia, sanidad y peso.' },
              { n: '02', t: 'Estructuración', d: 'CampoAmigo estructura el lote como activo invertible, definiendo plazo, costos y rentabilidad objetivo.' },
              { n: '03', t: 'Tokenización', d: 'GoodApps fracciona el activo en unidades digitales trazables. El inversor participa con su ticket.' },
              { n: '04', t: 'Ciclo operado', d: 'El feedlot ejecuta el ciclo completo: nutrición, sanidad, pesadas y trazabilidad blockchain.' },
              { n: '05', t: 'Liquidación', d: 'La carne se vende — frigorífico interno o exportación. El resultado se distribuye proporcionalmente.' },
            ].map((s, i) => (
              <div key={i} className="card card-pad" style={{ position: 'relative' }}>
                <div className="mono" style={{ fontSize: 11.5, color: 'var(--gold)', fontWeight: 600 }}>{s.n}</div>
                <div className="display" style={{ fontSize: 17, fontWeight: 600, marginTop: 10 }}>{s.t}</div>
                <div style={{ fontSize: 13.5, color: 'var(--ink-3)', marginTop: 8, lineHeight: 1.55 }}>{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section id="why" style={{ padding: '90px 32px', background: 'var(--bg-sand)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '.9fr 1.1fr', gap: 80, alignItems: 'flex-start' }}>
          <div style={{ position: 'sticky', top: 90 }}>
            <div className="h-eyebrow">Por qué invertir</div>
            <div className="display" style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.02em', marginTop: 6, lineHeight: 1.1 }}>
              Un activo real, con respaldo productivo verificable.
            </div>
            <p style={{ fontSize: 15, color: 'var(--ink-3)', marginTop: 18, lineHeight: 1.6 }}>
              No es deuda. No es un derivado. Es un kilo de carne que crece bajo gestión profesional, con trazabilidad documentada en cada paso del ciclo.
            </p>
            <div style={{ marginTop: 28, padding: 20, background: 'var(--bg-card)', borderRadius: 14, border: '1px solid var(--line)' }}>
              <div style={{ fontSize: 12, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.08em' }}>Frase conceptual</div>
              <div className="display" style={{ fontSize: 18, fontWeight: 500, marginTop: 8, fontStyle: 'italic', color: 'var(--ink)' }}>
                "Invertí en carne real. Nosotros gestionamos el feedlot, vos seguís la trazabilidad y participás del resultado."
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
            {[
              { i: 'cow', t: 'Activo real', d: 'Cada token está respaldado por animales con caravana, peso y sanidad verificable.' },
              { i: 'trend', t: 'Diversificación', d: 'Descorrelacionado de mercados financieros tradicionales.' },
              { i: 'globe', t: 'Potencial exportador', d: 'Acceso a 5 destinos: UE, China, Brasil, Chile, Medio Oriente.' },
              { i: 'shield', t: 'Gestión profesional', d: 'AgroComex y CampoAmigo operan el ciclo. Vos no gestionás campo.' },
              { i: 'hash', t: 'Trazabilidad blockchain', d: 'Pasaporte digital del lote: cada evento queda registrado.' },
              { i: 'ai', t: 'IA aplicada', d: 'Agentes predictivos analizan tu cartera y proyectan escenarios.' },
              { i: 'doc', t: 'Reportes auditables', d: 'Documentación contable y operativa disponible en tu panel.' },
              { i: 'dollar', t: 'Liquidación clara', d: 'Comprobante por ciclo. Capital + ganancia distribuida proporcionalmente.' },
            ].map((b, i) => {
              const I = Icon[b.i];
              return (
                <div key={i} className="card card-pad" style={{ background: 'var(--bg-card)' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--green-50)', color: 'var(--green-800)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <I size={18} />
                  </div>
                  <div className="display" style={{ fontSize: 15, fontWeight: 600, marginTop: 14 }}>{b.t}</div>
                  <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 6, lineHeight: 1.55 }}>{b.d}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECH */}
      <section id="tech" style={{ padding: '90px 32px', background: 'var(--petrol)', color: '#cfd8de' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '.15em', color: '#7d8c95' }}>Stack tecnológico</div>
          <div className="display" style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.02em', color: '#fff', maxWidth: 760, marginTop: 8 }}>
            Tecnología agroindustrial moderna, integrada con la operación real del campo.
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginTop: 50 }}>
            {[
              { t: 'Tokenización', d: 'Smart contracts simulados sobre red EVM. Custodia institucional. Tokens fraccionables.', i: 'token' },
              { t: 'Trazabilidad', d: 'Cada evento del ciclo emite un hash inmutable. Pasaporte digital del activo.', i: 'hash' },
              { t: 'Agentes de IA', d: '10 agentes especializados: ejecutivo, financiero, sanitario, predictivo, riesgo, auditoría.', i: 'ai' },
              { t: 'Integraciones', d: 'Balanzas, sistemas TMR, sensores ambientales, ERP frigorífico, sistemas SENASA.', i: 'spark' },
              { t: 'Reportes predictivos', d: 'Forecast de rentabilidad, sensibilidad a precio maíz / carne / FX.', i: 'trend' },
              { t: 'Documentación digital', d: 'Contratos, certificados, DTes, comprobantes — todo en un repositorio firmado.', i: 'doc' },
              { t: 'Auditoría continua', d: 'Logs por usuario, validaciones cruzadas, exportación a auditores externos.', i: 'shield' },
              { t: 'Seguridad', d: 'Login con Google, Apple, Microsoft o usuario propio. MFA + KYC + roles granulares.', i: 'user' },
            ].map((b, i) => {
              const II = Icon[b.i];
              return (
                <div key={i} style={{ padding: 20, border: '1px solid rgba(255,255,255,.08)', borderRadius: 12, background: 'rgba(255,255,255,.02)' }}>
                  <div style={{ color: '#38BDF8' }}><II size={20} /></div>
                  <div className="display" style={{ fontSize: 15, fontWeight: 600, color: '#fff', marginTop: 14 }}>{b.t}</div>
                  <div style={{ fontSize: 12.5, color: '#a5b3bb', marginTop: 6, lineHeight: 1.55 }}>{b.d}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ROLES */}
      <section style={{ padding: '90px 32px', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="h-eyebrow">Roles de la plataforma</div>
          <div className="display" style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.02em', marginTop: 6 }}>
            Un ecosistema, cuatro experiencias.
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginTop: 40 }}>
            {[
              { i: 'user', t: 'Administrador General', d: 'Centro de comando ejecutivo. KPIs en tiempo real, AgroAI, decisiones críticas.', cta: 'Ver panel admin', role: 'admin' },
              { i: 'cow', t: 'Operador', d: 'Gestión diaria del feedlot. Pesadas, alimentación, sanidad e incidencias.', cta: 'Ver panel operador', role: 'operator' },
              { i: 'wrench', t: 'Mantenimiento', d: 'Órdenes de trabajo, infraestructura, sensores, preventivo y correctivo.', cta: 'Ver panel mantenimiento', role: 'maintenance' },
              { i: 'trend', t: 'Inversor', d: 'App web premium. Cartera, oportunidades, simulador, trazabilidad y liquidaciones.', cta: 'Ver app inversor', role: 'investor' },
            ].map((r, i) => {
              const II = Icon[r.i];
              return (
                <div key={i} className="card card-pad-lg" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--green-50)', color: 'var(--green-800)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <II size={22} />
                  </div>
                  <div className="display" style={{ fontSize: 18, fontWeight: 600, marginTop: 18 }}>{r.t}</div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink-3)', marginTop: 8, lineHeight: 1.55, flex: 1 }}>{r.d}</div>
                  <button className="btn btn-secondary mt-4" onClick={() => go('login', { preselect: r.role })}>
                    {r.cta} <Icon.arrowRight size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SIMULATOR */}
      <section id="sim" style={{ padding: '90px 32px', background: 'var(--bg-card)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <div className="h-eyebrow">Simulador rápido</div>
              <div className="display" style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.02em', marginTop: 6 }}>
                Proyectá tu rendimiento en 10 segundos.
              </div>
            </div>
            <button className="btn btn-secondary" onClick={() => go('login', { preselect: 'investor', target: 'inv-simulator' })}>
              Abrir simulador avanzado <Icon.arrowRight size={14} />
            </button>
          </div>
          <div className="mt-6">
            <SimulatorWidget />
          </div>
        </div>
      </section>

      {/* TRACEABILITY */}
      <section id="trace" style={{ padding: '90px 32px', background: 'var(--bg-sand)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="h-eyebrow">Pasaporte digital del lote</div>
          <div className="display" style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.02em', marginTop: 6, maxWidth: 760 }}>
            Trazabilidad completa, evento por evento.
          </div>
          <div style={{ fontSize: 15, color: 'var(--ink-3)', marginTop: 12, maxWidth: 680, lineHeight: 1.6 }}>
            Cada lote tiene un pasaporte digital con eventos firmados criptográficamente — desde la compra del animal hasta la liquidación al inversor.
          </div>
          <div className="card mt-8" style={{ padding: 0, overflow: 'hidden' }}>
            <TraceTimelineCompact />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '110px 32px', background: 'linear-gradient(160deg, var(--green-900), var(--green-800) 55%, #143C50)' }}>
        <div style={{ maxWidth: 980, margin: '0 auto', textAlign: 'center', color: '#fff' }}>
          <div className="display" style={{ fontSize: 48, fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1.1 }}>
            El futuro de la inversión agropecuaria <span style={{ color: '#38BDF8' }}>será trazable, digital y respaldado por activos reales.</span>
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 40, flexWrap: 'wrap' }}>
            <button className="btn btn-gold btn-lg" onClick={() => go('login')}>Ingresar al prototipo</button>
            <button className="btn btn-lg" style={{ background: 'rgba(255,255,255,.08)', color: '#fff', border: '1px solid rgba(255,255,255,.18)' }}>Solicitar reunión</button>
            <button className="btn btn-lg" style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,.18)' }} onClick={() => go('login', { preselect: 'investor' })}>Ver demo inversor</button>
          </div>
          <div style={{ marginTop: 60, opacity: .8 }}>
            <BrandRow light />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: '40px 32px', background: 'var(--petrol)', color: '#7d8c95', fontSize: 12 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Logo light />
            <span>· Plataforma AgriFintech RWA</span>
          </div>
          <div style={{ display: 'flex', gap: 28 }}>
            <span>© 2026 BeefYield Capital</span>
            <span>Términos</span>
            <span>Privacidad</span>
            <span>Riesgos</span>
          </div>
        </div>
        <div style={{ maxWidth: 1280, margin: '24px auto 0', fontSize: 11, lineHeight: 1.6, color: '#5a6c75', borderTop: '1px solid rgba(255,255,255,.06)', paddingTop: 20 }}>
          Las proyecciones presentadas son estimativas y pueden variar según condiciones productivas, sanitarias, comerciales y regulatorias. La inversión en activos ganaderos tokenizados implica riesgos operativos, de mercado y biológicos. Prototipo de demostración — sin oferta pública vigente.
        </div>
      </footer>
    </div>
  );
}

// Compact dashboard mockup for hero
function LandingDashboardMockup() {
  return (
    <div style={{ position: 'relative' }}>
      <div className="card" style={{ padding: 18, borderRadius: 18, boxShadow: 'var(--shadow-lg)' }}>
        {/* faux topbar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: '#00C896' }} />
            <span style={{ fontSize: 12, color: 'var(--ink-2)', fontWeight: 500 }}>Centro de Decisiones</span>
            <span className="badge badge-gold">Live</span>
          </div>
          <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)' }}>26 may · 14:38</div>
        </div>
        {/* KPI strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
          {[
            { l: 'Capital adm.', v: '$2.4M', d: '+12.4%' },
            { l: 'Rent. proj.', v: '18.4%', d: '+0.6pp' },
            { l: 'Lotes activos', v: '9', d: '3 fondeo' },
          ].map((k, i) => (
            <div key={i} style={{ padding: 12, background: 'var(--bg-sand)', borderRadius: 10 }}>
              <div style={{ fontSize: 10, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.06em' }}>{k.l}</div>
              <div className="display" style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>{k.v}</div>
              <div style={{ fontSize: 10.5, color: 'var(--green-500)', marginTop: 2 }}>▲ {k.d}</div>
            </div>
          ))}
        </div>
        {/* chart placeholder */}
        <div style={{ background: 'var(--bg-sand)', borderRadius: 12, padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ fontSize: 12, fontWeight: 500 }}>Capital administrado</div>
            <div style={{ fontSize: 10.5, color: 'var(--ink-4)' }}>11 meses</div>
          </div>
          <LineArea data={MOCK.capitalSeries} height={130} color="#0E3B2E" />
        </div>
        {/* recommendation */}
        <div style={{ marginTop: 12, padding: 14, border: '1px solid var(--line)', borderRadius: 12, background: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--green-50)', color: 'var(--green-800)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon.ai size={14} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 600 }}>Recomendación AgroAI</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 3, lineHeight: 1.55 }}>
                Lote Angus 001 muestra conversión 8 % mejor que el promedio. Priorizar próxima emisión similar.
              </div>
            </div>
            <span className="badge badge-gold">Oportunidad</span>
          </div>
        </div>
      </div>
      {/* floating chip */}
      <div style={{ position: 'absolute', right: -16, bottom: 30, padding: '10px 14px', background: '#fff', borderRadius: 12, boxShadow: 'var(--shadow-md)', display: 'flex', alignItems: 'center', gap: 10, border: '1px solid var(--line)' }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--green-800)', color: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon.hash size={16} />
        </div>
        <div>
          <div style={{ fontSize: 10.5, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.06em' }}>Hash verificado</div>
          <div className="mono" style={{ fontSize: 11, fontWeight: 500 }}>0x8a2…f1c</div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: -14, top: 50, padding: '10px 14px', background: '#00A878', color: '#fff', borderRadius: 12, boxShadow: 'var(--shadow-md)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Icon.cow size={18} />
        <div>
          <div style={{ fontSize: 10.5, color: '#7CDDB6', textTransform: 'uppercase', letterSpacing: '.06em' }}>Pesada Lote 001</div>
          <div className="mono" style={{ fontSize: 12, fontWeight: 500 }}>348 kg · ADG 1.52</div>
        </div>
      </div>
    </div>
  );
}

// Quick simulator widget (landing)
function SimulatorWidget({ embedded = false }) {
  const [amount, setAmount] = React.useState(5000);
  const [plazo, setPlazo] = React.useState(180);
  const [riskProfile, setRiskProfile] = React.useState('Moderado');
  const [tipoLote, setTipoLote] = React.useState('Angus');
  const [precioCarne, setPrecioCarne] = React.useState(0);  // delta %
  const [costoAlim, setCostoAlim] = React.useState(0);

  // base yield by profile & breed
  const baseYield = useMemo(() => {
    const profileBoost = { 'Conservador': -3, 'Moderado': 0, 'Agresivo': 4 }[riskProfile];
    const breedBoost = { 'Angus': 2, 'Hereford': 1.5, 'Brangus': 1 }[tipoLote];
    return 18 + profileBoost + breedBoost;
  }, [riskProfile, tipoLote]);

  const adjusted = useMemo(() => {
    return baseYield + precioCarne * 0.6 - costoAlim * 0.4;
  }, [baseYield, precioCarne, costoAlim]);

  const tokens = Math.floor(amount / 10);
  const conservador = (adjusted * 0.55).toFixed(1);
  const base = adjusted.toFixed(1);
  const optimista = (adjusted * 1.35).toFixed(1);
  const retornoBase = (amount * (1 + adjusted/100 * (plazo/365))).toFixed(0);
  const retornoCons = (amount * (1 + adjusted * 0.55/100 * (plazo/365))).toFixed(0);
  const retornoOpt = (amount * (1 + adjusted * 1.35/100 * (plazo/365))).toFixed(0);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: embedded ? '1fr' : '1fr 1.2fr', gap: 18 }}>
      {/* Inputs */}
      <div className="card card-pad-lg">
        <div className="display" style={{ fontSize: 17, fontWeight: 600 }}>Parámetros de simulación</div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 4 }}>Movemos los datos en tiempo real.</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 22 }}>
          <Field label="Monto a invertir (USD)" value={`$${amount.toLocaleString()}`}>
            <input type="range" min="500" max="100000" step="500" value={amount} onChange={e => setAmount(+e.target.value)} style={{ width: '100%' }} />
          </Field>
          <Field label="Plazo estimado (días)" value={`${plazo} días`}>
            <input type="range" min="90" max="365" step="15" value={plazo} onChange={e => setPlazo(+e.target.value)} style={{ width: '100%' }} />
          </Field>
          <Field label="Perfil de riesgo">
            <div style={{ display: 'flex', gap: 6 }}>
              {['Conservador', 'Moderado', 'Agresivo'].map(p => (
                <button key={p} className={`btn btn-sm ${riskProfile === p ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setRiskProfile(p)} style={{ flex: 1 }}>{p}</button>
              ))}
            </div>
          </Field>
          <Field label="Tipo de lote">
            <div style={{ display: 'flex', gap: 6 }}>
              {['Angus', 'Hereford', 'Brangus'].map(p => (
                <button key={p} className={`btn btn-sm ${tipoLote === p ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setTipoLote(p)} style={{ flex: 1 }}>{p}</button>
              ))}
            </div>
          </Field>
          <Field label="Δ precio carne" value={`${precioCarne > 0 ? '+' : ''}${precioCarne}%`}>
            <input type="range" min="-20" max="20" value={precioCarne} onChange={e => setPrecioCarne(+e.target.value)} style={{ width: '100%' }} />
          </Field>
          <Field label="Δ costo alimento" value={`${costoAlim > 0 ? '+' : ''}${costoAlim}%`}>
            <input type="range" min="-20" max="30" value={costoAlim} onChange={e => setCostoAlim(+e.target.value)} style={{ width: '100%' }} />
          </Field>
        </div>
      </div>

      {/* Output */}
      <div className="card card-pad-lg" style={{ background: 'linear-gradient(160deg, #071A2D 0%, #0B3D3A 48%, #00845C 100%)', color: '#fff', border: 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '.12em', color: '#7CDDB6' }}>Resultado proyectado</div>
            <div className="display" style={{ fontSize: 38, fontWeight: 600, marginTop: 8 }}>
              ${(+retornoBase).toLocaleString()} <span style={{ fontSize: 16, color: '#7CDDB6', fontWeight: 400 }}>en {plazo} días</span>
            </div>
            <div style={{ marginTop: 6, fontSize: 13.5, color: '#7CDDB6' }}>
              Tokens estimados: <span className="mono" style={{ color: '#38BDF8' }}>{tokens.toLocaleString()} BYC</span>
            </div>
          </div>
          <span className="badge badge-gold">Escenario base · {base}%</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 28 }}>
          {[
            { l: 'Conservador', v: conservador, r: retornoCons, color: '#cfd8de' },
            { l: 'Base', v: base, r: retornoBase, color: '#38BDF8' },
            { l: 'Optimista', v: optimista, r: retornoOpt, color: '#7adba1' },
          ].map((s, i) => (
            <div key={i} style={{ padding: 14, border: '1px solid rgba(255,255,255,.12)', borderRadius: 10, background: 'rgba(255,255,255,.04)' }}>
              <div style={{ fontSize: 11, color: '#a5b3bb', textTransform: 'uppercase', letterSpacing: '.06em' }}>{s.l}</div>
              <div className="display" style={{ fontSize: 22, fontWeight: 600, marginTop: 6, color: s.color }}>{s.v}%</div>
              <div className="mono" style={{ fontSize: 11.5, color: '#cfd8de', marginTop: 2 }}>${(+s.r).toLocaleString()}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 24, padding: 14, background: 'rgba(255,255,255,.04)', borderRadius: 10, border: '1px solid rgba(245,165,36,.2)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <Icon.ai size={16} />
            <div style={{ flex: 1, fontSize: 12.5, lineHeight: 1.55, color: '#cfd8de' }}>
              <strong style={{ color: '#fff' }}>AgroAI:</strong> Con perfil {riskProfile.toLowerCase()}, lote {tipoLote} y plazo de {plazo} días, tu participación equivale a aproximadamente {Math.floor(tokens/100)} cabezas. Riesgos principales: {costoAlim > 10 ? 'aumento sostenido del maíz' : 'volatilidad del precio internacional de la carne'}.
            </div>
          </div>
        </div>

        <div style={{ fontSize: 10.5, color: '#7d8c95', marginTop: 16, lineHeight: 1.55 }}>
          Las proyecciones son estimativas y pueden variar según condiciones productivas, sanitarias, comerciales y regulatorias.
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, children }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <div style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 500 }}>{label}</div>
        {value && <div className="mono" style={{ fontSize: 12, color: 'var(--ink)', fontWeight: 600 }}>{value}</div>}
      </div>
      {children}
    </div>
  );
}

function TraceTimelineCompact() {
  const events = MOCK.trazabilidad.slice(0, 8);
  return (
    <div style={{ padding: '24px 4px' }}>
      <div style={{ display: 'flex', overflowX: 'auto', padding: '0 24px', gap: 0 }}>
        {events.map((e, i) => {
          const isPending = e.status === 'Pendiente';
          const isCurrent = e.status === 'En curso';
          return (
            <div key={i} style={{ minWidth: 200, flexShrink: 0, position: 'relative', paddingRight: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <div style={{
                  width: 24, height: 24, borderRadius: 999,
                  background: isPending ? 'var(--bg-muted)' : isCurrent ? 'var(--gold)' : 'var(--green-700)',
                  color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  border: isCurrent ? '2px solid #fff' : 'none',
                  boxShadow: isCurrent ? '0 0 0 2px var(--gold)' : 'none',
                }}>
                  {isPending ? <span style={{ color: 'var(--ink-4)', fontSize: 10 }}>•</span> : <Icon.check size={12} />}
                </div>
                {i < events.length - 1 && (
                  <div style={{ height: 2, background: 'var(--line)', flex: 1 }} />
                )}
              </div>
              <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)' }}>{fmt.date(e.date)}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginTop: 2 }}>{e.label}</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 4, lineHeight: 1.5 }}>{e.actor}</div>
              <div className="mono" style={{ fontSize: 10.5, color: 'var(--green-700)', marginTop: 4 }}>{e.hash}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============== LOGIN ==============
function Login({ go, preselect }) {
  const [role, setRole] = useState(preselect || 'admin');
  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1.1fr .9fr', background: 'var(--bg)' }}>
      {/* Left: brand */}
      <div style={{ background: 'linear-gradient(160deg, #071A2D 0%, #0B3D3A 48%, #00845C 100%)', padding: 48, color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 80% 20%, rgba(245,165,36,.12), transparent 50%), radial-gradient(ellipse at 20% 80%, rgba(0,168,120,.10), transparent 50%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative' }}>
          <Logo light />
        </div>
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '.18em', color: '#38BDF8' }}>AgriFintech RWA</div>
          <div className="display" style={{ fontSize: 44, fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1.1, marginTop: 12 }}>
            Accedé a tu ecosistema de inversión ganadera trazable.
          </div>
          <div style={{ fontSize: 14.5, color: '#cfd8de', marginTop: 18, maxWidth: 460, lineHeight: 1.6 }}>
            Centro de comando ejecutivo, app del inversor, panel del operador y agentes de IA — todo en una sola plataforma.
          </div>
        </div>
        <div style={{ position: 'relative' }}>
          <BrandRow light />
        </div>
      </div>

      {/* Right: form */}
      <div style={{ padding: 48, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ maxWidth: 420, margin: '0 auto', width: '100%' }}>
          <div className="display" style={{ fontSize: 26, fontWeight: 600 }}>Ingresar a la plataforma</div>
          <div style={{ fontSize: 13.5, color: 'var(--ink-3)', marginTop: 6 }}>
            Seleccioná tu rol para acceder al prototipo. Las cuentas están preconfiguradas para demo.
          </div>

          {/* Role selector */}
          <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            {[
              { id: 'admin', label: 'Administrador General', desc: 'Centro de comando', icon: 'user' },
              { id: 'investor', label: 'Inversor', desc: 'App web del inversor', icon: 'trend' },
              { id: 'operator', label: 'Operador', desc: 'Operación diaria', icon: 'cow' },
              { id: 'maintenance', label: 'Mantenimiento', desc: 'Infraestructura', icon: 'wrench' },
              { id: 'vet', label: 'Veterinario', desc: 'Centro sanitario', icon: 'pill' },
            ].map(r => {
              const II = Icon[r.icon];
              const active = role === r.id;
              return (
                <button key={r.id} onClick={() => setRole(r.id)} style={{
                  padding: 14, borderRadius: 12, textAlign: 'left',
                  border: active ? '1.5px solid var(--green-700)' : '1px solid var(--line)',
                  background: active ? 'var(--green-50)' : '#fff',
                  display: 'flex', flexDirection: 'column', gap: 6,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: active ? 'var(--green-800)' : 'var(--bg-sand)', color: active ? '#F5A524' : 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <II size={15} />
                    </div>
                    {active && <Icon.check size={14} />}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{r.label}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>{r.desc}</div>
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <input className="input" placeholder="Email" defaultValue={
              { admin: 'andres.galarza@beefyield.io', operator: 'm.quiroga@feedlot.beefyield.io', maintenance: 'j.romero@feedlot.beefyield.io', investor: 'tomas.iglesias@gmail.com', vet: 'dr.aguirre@vet.beefyield.io' }[role]
            } />
            <input className="input" type="password" placeholder="Contraseña" defaultValue="••••••••••" />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ink-3)' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <input type="checkbox" defaultChecked /> Recordarme
              </label>
              <a style={{ color: 'var(--green-700)', cursor: 'pointer' }}>¿Olvidaste tu contraseña?</a>
            </div>
            <button className="btn btn-primary btn-lg" onClick={() => go({ view: 'app', role })}>
              Ingresar como {role === 'admin' ? 'Admin' : role === 'investor' ? 'Inversor' : role === 'operator' ? 'Operador' : role === 'vet' ? 'Veterinario' : 'Mantenimiento'} <Icon.arrowRight size={15} />
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '20px 0', color: 'var(--ink-4)', fontSize: 11 }}>
            <div style={{ height: 1, background: 'var(--line)', flex: 1 }} />
            o continuá con
            <div style={{ height: 1, background: 'var(--line)', flex: 1 }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            <button className="btn btn-secondary" onClick={() => go({ view: 'app', role })}>
              <svg width="16" height="16" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                <path d="M22 12.27c0-.72-.06-1.4-.18-2.06H12v3.9h5.65c-.25 1.3-1 2.4-2.13 3.13v2.6h3.44C20.99 18.06 22 15.4 22 12.27z" fill="#4285F4"/>
                <path d="M12 22c2.88 0 5.3-.96 7.07-2.6l-3.44-2.6c-.96.65-2.18 1.04-3.63 1.04-2.79 0-5.15-1.88-6-4.4H2.45v2.7C4.2 19.55 7.8 22 12 22z" fill="#34A853"/>
                <path d="M6 13.44c-.21-.65-.33-1.34-.33-2.06s.12-1.4.33-2.06v-2.7H2.45A9.97 9.97 0 0 0 1.5 12c0 1.62.39 3.15 1.07 4.5l3.43-3.06z" fill="#FBBC05"/>
                <path d="M12 5.5c1.57 0 2.98.54 4.09 1.6L19.18 4C17.3 2.27 14.88 1.5 12 1.5c-4.2 0-7.8 2.45-9.55 6L6 9.94C6.85 7.38 9.21 5.5 12 5.5z" fill="#EA4335"/>
              </svg>
              Google
            </button>
            <button className="btn btn-secondary" onClick={() => go({ view: 'app', role })}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#0B1F33" style={{ flexShrink: 0 }}>
                <path d="M17.05 12.04c-.02-2.32 1.9-3.44 1.99-3.5-1.09-1.59-2.78-1.81-3.38-1.84-1.44-.15-2.81.85-3.55.85-.74 0-1.86-.83-3.06-.81-1.57.02-3.03.92-3.84 2.33-1.64 2.85-.42 7.06 1.18 9.37.79 1.13 1.71 2.4 2.93 2.36 1.18-.05 1.62-.76 3.05-.76 1.42 0 1.82.76 3.06.73 1.27-.02 2.07-1.15 2.84-2.29.9-1.31 1.27-2.58 1.29-2.65-.03-.01-2.47-.95-2.51-3.79zM14.7 5.21c.65-.79 1.09-1.88.97-2.97-.94.04-2.08.62-2.75 1.41-.6.7-1.13 1.81-.99 2.88 1.05.08 2.12-.53 2.77-1.32z"/>
              </svg>
              Apple
            </button>
            <button className="btn btn-secondary" onClick={() => go({ view: 'app', role })}>
              <svg width="14" height="14" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                <rect x="2" y="2" width="9.5" height="9.5" fill="#F25022"/>
                <rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00"/>
                <rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF"/>
                <rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900"/>
              </svg>
              Microsoft
            </button>
          </div>

          <div style={{ marginTop: 24, fontSize: 12.5, color: 'var(--ink-3)', textAlign: 'center' }}>
            ¿No tenés cuenta? <a style={{ color: 'var(--green-700)', cursor: 'pointer' }}>Crear cuenta de inversor</a>
          </div>
          <div style={{ marginTop: 14, textAlign: 'center' }}>
            <button className="btn btn-ghost btn-sm" onClick={() => go({ view: 'landing' })}>← Volver a la landing</button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Landing, Login, SimulatorWidget });
