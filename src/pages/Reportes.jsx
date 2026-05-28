// ─── ESTILOS (mismo sistema que Dashboard) ───────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
 
  .rep-root * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'DM Sans', sans-serif; }
 
  /* ── PAGE HEADER ── */
  .rep-page-header {
    display: flex; align-items: flex-end; justify-content: space-between;
    margin-bottom: 24px; flex-wrap: wrap; gap: 12px;
  }
  .rep-page-title { font-size: 22px; font-weight: 600; color: #f0f0f5; }
  .rep-page-sub   { font-size: 13px; color: #5a5a6a; margin-top: 3px; }
 
  /* ── FILTROS DE PERÍODO ── */
  .rep-filters {
    display: flex; gap: 6px;
  }
  .rep-filter-btn {
    padding: 7px 16px;
    border-radius: 8px;
    font-size: 12px; font-weight: 500;
    cursor: pointer;
    border: 1px solid #1e1e2a;
    background: #111118;
    color: #6a6a7a;
    font-family: 'DM Sans', sans-serif;
    transition: all 0.15s;
  }
  .rep-filter-btn:hover  { background: #18181f; color: #c0c0cc; }
  .rep-filter-btn.active { background: #1a0c0c; color: #e74c3c; border-color: #c0392b44; }
 
  /* ── MÉTRICAS ── */
  .rep-metrics {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin-bottom: 24px;
  }
  .rep-metric {
    background: #111118;
    border: 1px solid #1e1e2a;
    border-radius: 14px;
    padding: 18px 20px;
    position: relative; overflow: hidden;
    transition: border-color 0.2s;
  }
  .rep-metric:hover { border-color: #2e2e3e; }
  .rep-metric::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, #c0392b, transparent);
    opacity: 0; transition: opacity 0.2s;
  }
  .rep-metric:hover::before { opacity: 1; }
  .rep-metric-top {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 14px;
  }
  .rep-metric-label { font-size: 12px; color: #5a5a6a; font-weight: 500; }
  .rep-metric-icon  {
    width: 32px; height: 32px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
  }
  .rep-metric-value {
    font-size: 26px; font-weight: 600; color: #f0f0f5;
    font-family: 'DM Mono', monospace; margin-bottom: 6px;
  }
  .rep-metric-delta { font-size: 11px; display: flex; align-items: center; gap: 4px; }
  .rep-delta-up   { color: #27ae60; }
  .rep-delta-down { color: #e74c3c; }
 
  /* ── GRID 2 COLUMNAS ── */
  .rep-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; }
 
  /* ── CARDS ── */
  .rep-card {
    background: #111118;
    border: 1px solid #1e1e2a;
    border-radius: 14px; overflow: hidden;
  }
  .rep-card-head {
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 20px; border-bottom: 1px solid #1a1a24;
  }
  .rep-card-title  { font-size: 13px; font-weight: 600; color: #c0c0cc; }
  .rep-card-sub    { font-size: 11px; color: #3a3a4a; font-family: 'DM Mono', monospace; }
  .rep-card-body   { padding: 20px; }
 
  /* ── BARRAS ── */
  .rep-bars { display: flex; align-items: flex-end; gap: 8px; height: 110px; }
  .rep-bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 5px; height: 100%; justify-content: flex-end; }
  .rep-bar {
    width: 100%; border-radius: 5px 5px 0 0;
    background: #1e1e2a; transition: background 0.2s; cursor: pointer;
  }
  .rep-bar.hi { background: linear-gradient(180deg, #e74c3c, #922b21); }
  .rep-bar:hover { background: #c0392b44; }
  .rep-bar.hi:hover { background: linear-gradient(180deg, #ff6b5b, #c0392b); }
  .rep-bar-lbl { font-size: 10px; color: #3a3a4a; font-family: 'DM Mono', monospace; }
  .rep-bar-val { font-size: 9px; color: #5a5a6a; font-family: 'DM Mono', monospace; }
 
  /* ── LISTA RANKING ── */
  .rep-rank-item {
    display: flex; align-items: center; gap: 12px;
    padding: 10px 0; border-bottom: 1px solid #16161e;
  }
  .rep-rank-item:last-child { border-bottom: none; padding-bottom: 0; }
  .rep-rank-num {
    width: 22px; height: 22px; border-radius: 6px;
    background: #1a1a24; display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 600; color: #4a4a5a;
    font-family: 'DM Mono', monospace; flex-shrink: 0;
  }
  .rep-rank-num.top { background: #1a0c0c; color: #e74c3c; }
  .rep-rank-name  { font-size: 13px; color: #d4d4de; font-weight: 500; flex: 1; }
  .rep-rank-count { font-size: 12px; color: #6a6a7a; font-family: 'DM Mono', monospace; }
  .rep-rank-bar-wrap { width: 80px; height: 4px; background: #1e1e2a; border-radius: 2px; }
  .rep-rank-bar-fill { height: 4px; border-radius: 2px; background: linear-gradient(90deg, #c0392b, #e74c3c); }
 
  /* ── TABLA RESUMEN ── */
  .rep-table-wrap {
    background: #111118; border: 1px solid #1e1e2a;
    border-radius: 14px; overflow: hidden; margin-bottom: 20px;
  }
  .rep-table-head {
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 20px; border-bottom: 1px solid #1a1a24;
  }
  .rep-table-title { font-size: 13px; font-weight: 600; color: #c0c0cc; }
  .rep-table { width: 100%; border-collapse: collapse; }
  .rep-table thead tr { border-bottom: 1px solid #1a1a24; }
  .rep-table th {
    padding: 10px 20px; text-align: left;
    font-size: 10px; color: #4a4a5a; font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.08em;
    font-family: 'DM Mono', monospace;
  }
  .rep-table td {
    padding: 13px 20px; border-bottom: 1px solid #16161e;
    color: #a0a0b0; font-size: 13px;
  }
  .rep-table tbody tr:last-child td { border-bottom: none; }
  .rep-table tbody tr { transition: background 0.15s; }
  .rep-table tbody tr:hover td { background: #141420; }
  .rep-num { font-family: 'DM Mono', monospace; color: #d4d4de !important; }
  .rep-green { color: #2ecc71 !important; }
  .rep-red   { color: #e74c3c !important; }
 
  /* ── LÍNEA TREND ── */
  .rep-line-wrap { position: relative; }
 
  /* ── EXPORT BTN ── */
  .rep-export-btn {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 7px 14px;
    background: #111118; border: 1px solid #1e1e2a; border-radius: 8px;
    color: #6a6a7a; font-size: 12px; font-weight: 500;
    cursor: pointer; transition: all 0.15s;
    font-family: 'DM Sans', sans-serif;
  }
  .rep-export-btn:hover { background: #18181f; color: #c0c0cc; border-color: #2e2e3e; }
 
  /* ── SCROLLBAR ── */
  .rep-root::-webkit-scrollbar { width: 4px; }
  .rep-root::-webkit-scrollbar-track { background: transparent; }
  .rep-root::-webkit-scrollbar-thumb { background: #2e2e3e; border-radius: 4px; }
`;
 
// ─── DATOS SIMULADOS ──────────────────────────────────
const DATOS_SEMANA  = [
  { dia: "Lun", ventas: 3200  },
  { dia: "Mar", ventas: 4800  },
  { dia: "Mié", ventas: 3900  },
  { dia: "Jue", ventas: 5200  },
  { dia: "Vie", ventas: 7400  },
  { dia: "Sáb", ventas: 9100  },
  { dia: "Dom", ventas: 8600  },
];
const DATOS_MES = [
  { dia: "S1",  ventas: 28000 },
  { dia: "S2",  ventas: 34000 },
  { dia: "S3",  ventas: 31000 },
  { dia: "S4",  ventas: 41000 },
];
const DATOS_ANIO = [
  { dia: "Ene", ventas: 92000  },
  { dia: "Feb", ventas: 85000  },
  { dia: "Mar", ventas: 104000 },
  { dia: "Abr", ventas: 118000 },
  { dia: "May", ventas: 97000  },
  { dia: "Jun", ventas: 123000 },
  { dia: "Jul", ventas: 131000 },
  { dia: "Ago", ventas: 128000 },
  { dia: "Sep", ventas: 109000 },
  { dia: "Oct", ventas: 142000 },
  { dia: "Nov", ventas: 155000 },
  { dia: "Dic", ventas: 0      },
];
 
const TOP_PIZZAS = [
  { nombre: "Pepperoni",       vendidas: 312, pct: 100 },
  { nombre: "Hawaiana",        vendidas: 224, pct: 72  },
  { nombre: "4 Quesos",        vendidas: 198, pct: 63  },
  { nombre: "Mexicana",        vendidas: 175, pct: 56  },
  { nombre: "Chicken Búfalo",  vendidas: 160, pct: 51  },
  { nombre: "Pastor",          vendidas: 143, pct: 46  },
  { nombre: "Vegetariana",     vendidas: 121, pct: 39  },
];
 
const RESUMEN_SEMANA = [
  { periodo: "Lunes",     ventas: 3200,  pedidos: 18, ticket: 177.78, vs: +8  },
  { periodo: "Martes",    ventas: 4800,  pedidos: 27, ticket: 177.78, vs: +15 },
  { periodo: "Miércoles", ventas: 3900,  pedidos: 22, ticket: 177.27, vs: -4  },
  { periodo: "Jueves",    ventas: 5200,  pedidos: 29, ticket: 179.31, vs: +33 },
  { periodo: "Viernes",   ventas: 7400,  pedidos: 41, ticket: 180.49, vs: +42 },
  { periodo: "Sábado",    ventas: 9100,  pedidos: 51, ticket: 178.43, vs: +23 },
  { periodo: "Domingo",   ventas: 8600,  pedidos: 48, ticket: 179.17, vs: -5  },
];
 
// ─── ICONOS SVG ──────────────────────────────────────
const Icon = {
  money:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  orders:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>,
  ticket:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v2z"/></svg>,
  pizza:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z"/></svg>,
  download: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  upArrow:  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>,
  dnArrow:  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>,
};
 
// ─── COMPONENTE PRINCIPAL ─────────────────────────────
export default function Reportes() {
  const [periodo, setPeriodo] = useState("semana");
 
  // Selecciona datos según período
  const datos =
    periodo === "semana" ? DATOS_SEMANA :
    periodo === "mes"    ? DATOS_MES    :
                           DATOS_ANIO;
 
  const maxVenta = Math.max(...datos.map(d => d.ventas));
  const totalVentas  = datos.reduce((a, d) => a + d.ventas, 0);
  const totalPedidos = RESUMEN_SEMANA.reduce((a, r) => a + r.pedidos, 0);
  const ticketProm   = totalVentas / totalPedidos;
  const topPizza     = TOP_PIZZAS[0].nombre;
 
  // ── Gráfica de línea SVG ────────────────────────────
  const W = 400; const H = 100; const PAD = 10;
  const pts = datos.map((d, i) => {
    const x = PAD + (i / (datos.length - 1)) * (W - PAD * 2);
    const y = H - PAD - (d.ventas / maxVenta) * (H - PAD * 2);
    return `${x},${y}`;
  });
  const polyline = pts.join(" ");
  // Área bajo la curva
  const areaPoints =
    `${PAD},${H - PAD} ` + polyline + ` ${W - PAD},${H - PAD}`;
 
  return (
    <div className="rep-root">
      <style>{styles}</style>
 
      {/* ── HEADER ── */}
      <div className="rep-page-header">
        <div>
          <div className="rep-page-title">Reportes</div>
          <div className="rep-page-sub">Resumen de rendimiento del negocio</div>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {/* Filtros período */}
          <div className="rep-filters">
            {["semana", "mes", "año"].map(p => (
              <button
                key={p}
                className={`rep-filter-btn${periodo === p ? " active" : ""}`}
                onClick={() => setPeriodo(p)}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
          <button className="rep-export-btn">
            {Icon.download} Exportar
          </button>
        </div>
      </div>
 
      {/* ── MÉTRICAS ── */}
      <div className="rep-metrics">
        {[
          {
            label: "Ventas totales",
            value: `$${totalVentas.toLocaleString()}`,
            delta: "+12%",
            up: true,
            icon: Icon.money,
            color: "#c0392b22",
          },
          {
            label: "Pedidos",
            value: totalPedidos,
            delta: "+8%",
            up: true,
            icon: Icon.orders,
            color: "#1a4d2a22",
          },
          {
            label: "Ticket promedio",
            value: `$${ticketProm.toFixed(0)}`,
            delta: "+3%",
            up: true,
            icon: Icon.ticket,
            color: "#1f140822",
          },
          {
            label: "Más vendida",
            value: topPizza,
            delta: "312 unidades",
            up: null,
            icon: Icon.pizza,
            color: "#1a1a2a",
          },
        ].map((m, i) => (
          <div className="rep-metric" key={i}>
            <div className="rep-metric-top">
              <span className="rep-metric-label">{m.label}</span>
              <div className="rep-metric-icon" style={{ background: m.color }}>
                <span style={{ color: "#e74c3c" }}>{m.icon}</span>
              </div>
            </div>
            <div className="rep-metric-value" style={{ fontSize: i === 3 ? "16px" : undefined, paddingTop: i === 3 ? "6px" : undefined }}>
              {m.value}
            </div>
            <div className="rep-metric-delta">
              {m.up === true  && <><span className="rep-delta-up">{Icon.upArrow}</span><span className="rep-delta-up">{m.delta} vs período anterior</span></>}
              {m.up === false && <><span className="rep-delta-down">{Icon.dnArrow}</span><span className="rep-delta-down">{m.delta}</span></>}
              {m.up === null  && <span style={{ color: "#5a5a6a" }}>{m.delta}</span>}
            </div>
          </div>
        ))}
      </div>
 
      {/* ── GRÁFICAS: TENDENCIA + TOP PIZZAS ── */}
      <div className="rep-grid-2">
 
        {/* Tendencia de ventas */}
        <div className="rep-card">
          <div className="rep-card-head">
            <span className="rep-card-title">Tendencia de ventas</span>
            <span className="rep-card-sub">
              {periodo === "semana" ? "Últimos 7 días" : periodo === "mes" ? "Últimas 4 semanas" : "Enero – Noviembre"}
            </span>
          </div>
          <div className="rep-card-body">
            {/* Línea SVG */}
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "100px", overflow: "visible", marginBottom: "12px" }}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#c0392b" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#c0392b" stopOpacity="0"    />
                </linearGradient>
              </defs>
              {/* Líneas guía */}
              {[0, 0.33, 0.66, 1].map((f, i) => (
                <line key={i}
                  x1={PAD} y1={PAD + f * (H - PAD * 2)}
                  x2={W - PAD} y2={PAD + f * (H - PAD * 2)}
                  stroke="#1e1e2a" strokeWidth="1"
                />
              ))}
              {/* Área */}
              <polygon points={areaPoints} fill="url(#areaGrad)" />
              {/* Línea */}
              <polyline points={polyline} fill="none" stroke="#e74c3c" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
              {/* Puntos */}
              {pts.map((pt, i) => {
                const [x, y] = pt.split(",").map(Number);
                return (
                  <circle key={i} cx={x} cy={y} r="3.5"
                    fill={datos[i].ventas === maxVenta ? "#e74c3c" : "#0b0b0f"}
                    stroke="#e74c3c" strokeWidth="2"
                  />
                );
              })}
            </svg>
            {/* Etiquetas eje X */}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0 2px" }}>
              {datos.map((d, i) => (
                <span key={i} style={{ fontSize: "10px", color: "#3a3a4a", fontFamily: "'DM Mono', monospace" }}>
                  {d.dia}
                </span>
              ))}
            </div>
          </div>
        </div>
 
        {/* Top pizzas */}
        <div className="rep-card">
          <div className="rep-card-head">
            <span className="rep-card-title">Pizzas más vendidas</span>
            <span className="rep-card-sub">Esta semana</span>
          </div>
          <div className="rep-card-body">
            {TOP_PIZZAS.map((p, i) => (
              <div className="rep-rank-item" key={i}>
                <div className={`rep-rank-num${i === 0 ? " top" : ""}`}>{i + 1}</div>
                <span className="rep-rank-name">{p.nombre}</span>
                <div className="rep-rank-bar-wrap">
                  <div className="rep-rank-bar-fill" style={{ width: `${p.pct}%` }} />
                </div>
                <span className="rep-rank-count">{p.vendidas} uds</span>
              </div>
            ))}
          </div>
        </div>
      </div>
 
      {/* ── BARRAS POR DÍA ── */}
      <div className="rep-card" style={{ marginBottom: "20px" }}>
        <div className="rep-card-head">
          <span className="rep-card-title">Ventas por período</span>
          <span className="rep-card-sub">Comparativa en barras</span>
        </div>
        <div className="rep-card-body">
          <div className="rep-bars">
            {datos.map((d, i) => {
              const h = Math.round((d.ventas / maxVenta) * 90);
              const esMax = d.ventas === maxVenta;
              return (
                <div className="rep-bar-col" key={i}>
                  <span className="rep-bar-val">${(d.ventas / 1000).toFixed(1)}k</span>
                  <div
                    className={`rep-bar${esMax ? " hi" : ""}`}
                    style={{ height: `${h}px` }}
                    title={`${d.dia}: $${d.ventas.toLocaleString()}`}
                  />
                  <span className="rep-bar-lbl">{d.dia}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
 
      {/* ── TABLA RESUMEN DIARIO ── */}
      <div className="rep-table-wrap">
        <div className="rep-table-head">
          <span className="rep-table-title">Desglose diario — semana actual</span>
        </div>
        <table className="rep-table">
          <thead>
            <tr>
              <th>Día</th>
              <th>Ventas</th>
              <th>Pedidos</th>
              <th>Ticket promedio</th>
              <th>vs día anterior</th>
            </tr>
          </thead>
          <tbody>
            {RESUMEN_SEMANA.map((r, i) => (
              <tr key={i}>
                <td style={{ color: "#d4d4de", fontWeight: 500 }}>{r.periodo}</td>
                <td className="rep-num">${r.ventas.toLocaleString()}</td>
                <td className="rep-num">{r.pedidos}</td>
                <td className="rep-num">${r.ticket.toFixed(2)}</td>
                <td>
                  <span className={r.vs >= 0 ? "rep-green" : "rep-red"}
                    style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "12px", fontFamily: "'DM Mono', monospace" }}>
                    {r.vs >= 0 ? Icon.upArrow : Icon.dnArrow}
                    {r.vs > 0 ? "+" : ""}{r.vs}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
 
    </div>
  );
}