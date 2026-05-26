// Operator + Maintenance role screens.

// ============== OPERATOR ==============
function OperatorDashboard() {
  const [tasks, setTasks] = useState(MOCK.operadorTasks);
  const toggle = (i) => setTasks(t => t.map((x, j) => j === i ? { ...x, done: !x.done } : x));
  const completed = tasks.filter(t => t.done).length;
  return (
    <div>
      <SectionHeader
        eyebrow="Operador · Feedlot Córdoba Norte"
        title="Buen día, Mauro. Tenés 7 tareas hoy."
        sub={`${completed} completadas · ${tasks.length - completed} pendientes · 1.485 cabezas bajo tu responsabilidad`}
        actions={<><button className="btn btn-secondary"><Icon.alert size={14}/> Notificar incidencia</button><button className="btn btn-primary"><Icon.plus size={14}/> Registrar pesada</button></>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 18 }}>
        <KPI label="Animales asignados" value="640" sub="Lote BYC-001 + BYC-003" icon={<Icon.cow size={15}/>} />
        <KPI label="ADG promedio diario" value="1,48 kg" delta={2.1} sub="Objetivo: 1,50" valueColor="var(--green-800)" icon={<Icon.spark size={15}/>} />
        <KPI label="Consumo TMR ayer" value="14,2 ton" sub="6 corrales activos" icon={<Icon.flame size={15}/>} />
        <KPI label="Animales con alerta" value="3" sub="Sanitaria · corral C-08" icon={<Icon.alert size={15}/>} valueColor="var(--gold)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
        {/* Tasks */}
        <div className="card card-pad-lg">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
            <div>
              <div className="display" style={{ fontSize: 16, fontWeight: 600 }}>Tareas del día</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>26 de mayo · turno 06:00 — 18:00</div>
            </div>
            <span className="badge badge-blue">{completed}/{tasks.length}</span>
          </div>
          <div className="progress-track" style={{ marginBottom: 18 }}><div className="progress-fill" style={{ width: `${completed/tasks.length*100}%` }} /></div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {tasks.map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px', background: t.done ? 'var(--bg-sand)' : '#fff', border: '1px solid var(--line)', borderRadius: 10, opacity: t.done ? .65 : 1 }}>
                <button onClick={() => toggle(i)} style={{
                  width: 22, height: 22, borderRadius: 999, background: t.done ? 'var(--green-700)' : 'transparent',
                  border: t.done ? 'none' : '1.5px solid var(--line)', color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {t.done && <Icon.check size={12}/>}
                </button>
                <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-3)', minWidth: 50 }}>{t.time}</div>
                <div style={{ flex: 1, fontSize: 13.5, textDecoration: t.done ? 'line-through' : 'none', color: t.done ? 'var(--ink-3)' : 'var(--ink)' }}>{t.label}</div>
                <span className={`badge ${t.priority === 'Alta' ? 'badge-red' : t.priority === 'Media' ? 'badge-gold' : 'badge-gray'}`}>{t.priority}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card card-pad">
            <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Animales con observación</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 14 }}>3 casos detectados por sensores</div>
            {[
              { id: 'AR-385108', corral: 'C-08', motivo: 'Caída de consumo (-22 %)', prio: 'Alta' },
              { id: 'AR-385112', corral: 'C-08', motivo: 'Temperatura corporal elevada', prio: 'Alta' },
              { id: 'AR-385144', corral: 'C-12', motivo: 'Movilidad reducida', prio: 'Media' },
            ].map((a, i) => (
              <div key={i} style={{ padding: '10px 0', borderBottom: i < 2 ? '1px solid var(--line-soft)' : 'none', display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--bg-sand)', color: 'var(--ink-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.cow size={14}/></div>
                <div style={{ flex: 1 }}>
                  <div className="mono" style={{ fontSize: 12, fontWeight: 600 }}>{a.id} · {a.corral}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>{a.motivo}</div>
                </div>
                <span className={`badge ${a.prio === 'Alta' ? 'badge-red' : 'badge-gold'}`}>{a.prio}</span>
              </div>
            ))}
          </div>

          <div className="card card-pad" style={{ background: 'linear-gradient(140deg, #102A43, #071A2D)', color: '#fff', border: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(56,189,248,.18)', color: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.ai size={16}/></div>
              <div style={{ flex: 1 }}>
                <div className="display" style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>Recomendación del agente IA</div>
                <div style={{ fontSize: 12.5, color: '#cfd8de', marginTop: 6, lineHeight: 1.55 }}>
                  Priorizar control veterinario en corral C-08 antes de las 11:00. El patrón de consumo coincide con casos previos de acidosis ruminal. Revisar ración TMR.
                </div>
                <button className="btn btn-gold btn-sm" style={{ marginTop: 12 }}>Aplicar recomendación</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Corrales */}
      <div className="card card-pad mt-4">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
          <div>
            <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Estado por corral</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>6 corrales bajo tu turno</div>
          </div>
          <button className="btn btn-secondary btn-sm">Ver todos <Icon.arrowRight size={12}/></button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 10 }}>
          {['C-04','C-05','C-07','C-08','C-12','C-14'].map((c, i) => {
            const alert = c === 'C-08' || c === 'C-12';
            const head = 50 + (i * 13) % 28;
            return (
              <div key={c} style={{ padding: 14, border: '1px solid var(--line)', borderRadius: 10, background: alert ? 'rgba(216,154,43,.06)' : '#fff' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="mono" style={{ fontSize: 12.5, fontWeight: 600 }}>{c}</div>
                  {alert && <span style={{ width: 6, height: 6, background: '#D89A2B', borderRadius: 999 }} />}
                </div>
                <div className="display mono" style={{ fontSize: 22, fontWeight: 600, marginTop: 6 }}>{head}</div>
                <div style={{ fontSize: 10.5, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.06em' }}>cabezas</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 10.5, color: 'var(--ink-3)' }}>
                  <span>ADG</span><span className="mono">{(1.3 + i*0.05).toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 10.5, color: 'var(--ink-3)' }}>
                  <span>FCR</span><span className="mono">{(6.0 + i*0.15).toFixed(1)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============== MAINTENANCE ==============
function MaintenanceDashboard() {
  const [orders, setOrders] = useState(MOCK.ordenesTrabajo);
  return (
    <div>
      <SectionHeader
        eyebrow="Mantenimiento · Centro operativo"
        title="Infraestructura, equipos y sensores"
        sub="5 órdenes activas · 1 vencida · 12 sensores en línea · 3 mantenimientos preventivos esta semana"
        actions={<><button className="btn btn-secondary"><Icon.cog size={14}/> Plan preventivo</button><button className="btn btn-primary"><Icon.plus size={14}/> Nueva OT</button></>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 18 }}>
        <KPI label="Órdenes abiertas" value="3" sub="2 en curso, 1 vencida" icon={<Icon.wrench size={15}/>} />
        <KPI label="Programadas" value="2" sub="Próx. vto: 27/05" icon={<Icon.cog size={15}/>} />
        <KPI label="Vencidas" value="1" sub="OT-235 sensor silo 3" valueColor="var(--red)" icon={<Icon.alert size={15}/>} />
        <KPI label="MTBF promedio" value="186 d" delta={6.2} sub="Mean time between failures" />
        <KPI label="Disponibilidad" value="98,4%" sub="Equipos críticos" valueColor="var(--green-800)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
        <div className="card" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Órdenes de trabajo</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>Asignadas a tu equipo</div>
            </div>
            <button className="btn btn-secondary btn-sm"><Icon.filter size={12}/> Filtrar</button>
          </div>
          <table className="tbl">
            <thead><tr><th>OT</th><th>Título</th><th>Área</th><th>Prioridad</th><th>Vence</th><th>Estado</th><th>Impacto</th></tr></thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} className="row-hover">
                  <td className="mono">{o.id}</td>
                  <td><div style={{ fontWeight: 500 }}>{o.titulo}</div><div style={{ fontSize: 11, color: 'var(--ink-4)' }}>{o.responsable}</div></td>
                  <td>{o.area}</td>
                  <td><span className={`badge ${o.prioridad === 'Alta' ? 'badge-red' : o.prioridad === 'Media' ? 'badge-gold' : 'badge-gray'}`}>{o.prioridad}</span></td>
                  <td className="mono">{fmt.date(o.vence)}</td>
                  <td><span className={`badge ${o.estado === 'Vencida' ? 'badge-red' : o.estado === 'En curso' ? 'badge-gold' : o.estado === 'Resuelta' ? 'badge-green' : 'badge-blue'}`}>{o.estado}</span></td>
                  <td className="mono" style={{ fontSize: 11.5, color: o.impacto !== '—' ? 'var(--ink-2)' : 'var(--ink-4)' }}>{o.impacto}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card card-pad">
            <div className="display" style={{ fontSize: 14, fontWeight: 600 }}>Salud por área</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 14 }}>Score 0-100 · sensores en vivo</div>
            {[
              { l: 'Bebederos', v: 88, color: '#00A878' },
              { l: 'Comederos', v: 94, color: '#00A878' },
              { l: 'Alambrados', v: 96, color: '#00A878' },
              { l: 'Sistemas de agua', v: 91, color: '#00A878' },
              { l: 'Sistemas eléctricos', v: 87, color: '#38BDF8' },
              { l: 'Balanzas', v: 92, color: '#00A878' },
              { l: 'Sensores ambientales', v: 78, color: '#38BDF8' },
              { l: 'Cámaras CCTV', v: 99, color: '#00A878' },
              { l: 'Maquinaria', v: 84, color: '#38BDF8' },
            ].map(s => (
              <div key={s.l} style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 4 }}>
                  <span>{s.l}</span>
                  <span className="mono" style={{ fontWeight: 600 }}>{s.v}</span>
                </div>
                <div className="progress-track"><div className="progress-fill" style={{ width: `${s.v}%`, background: s.color }} /></div>
              </div>
            ))}
          </div>

          <div className="card card-pad" style={{ background: 'var(--petrol)', color: '#fff' }}>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(56,189,248,.18)', color: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.ai size={16}/></div>
              <div>
                <div className="display" style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>Agente IA · Mantenimiento</div>
                <div style={{ fontSize: 12, color: '#cfd8de', marginTop: 6, lineHeight: 1.55 }}>
                  Detectado patrón de falla recurrente en sensores ambientales del Feedlot Córdoba Norte (3 incidencias en 30 días). Recomendado: reemplazo masivo del lote 2024-B.
                </div>
                <button className="btn btn-gold btn-sm" style={{ marginTop: 10 }}>Ver patrón completo</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card card-pad mt-4">
        <div className="display" style={{ fontSize: 15, fontWeight: 600 }}>Mantenimiento preventivo · próximos 14 días</div>
        <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, marginBottom: 14 }}>Planificación automática basada en horas de uso y vencimientos</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {[
            { t: 'Calibración balanza Tru-Test #1', when: '27/05', who: 'L. Castro' },
            { t: 'Limpieza filtro agua sector norte', when: '29/05', who: 'M. Quiroga' },
            { t: 'Lubricación rodillos comedero', when: '02/06', who: 'J. Romero' },
            { t: 'Revisión grupo electrógeno', when: '04/06', who: 'L. Castro' },
          ].map((p, i) => (
            <div key={i} style={{ padding: 14, border: '1px solid var(--line)', borderRadius: 10, background: '#F8FAFC' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span className="badge badge-blue">Preventivo</span>
                <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{p.when}</div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, marginTop: 10, lineHeight: 1.4 }}>{p.t}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 6 }}><Icon.user size={11}/> {p.who}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { OperatorDashboard, MaintenanceDashboard });
