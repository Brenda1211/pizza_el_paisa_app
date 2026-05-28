import { useEffect, useState } from "react";
 
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
 
  /* ── RESET: bloquea estilos globales del proyecto ── */
  .db-root, .db-root *, .db-root *::before, .db-root *::after {
    box-sizing: border-box !important;
  }
  .db-root button { font-family: 'DM Sans', sans-serif; }
 
  .db-root * { box-sizing: border-box; margin: 0; padding: 0; }
 
  .db-root {
    display: flex !important;
    flex-direction: row !important;
    height: 100vh;
    background: #0b0b0f;
    color: #d4d4de;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    overflow: hidden;
  }
 
  /* ── SIDEBAR ── */
  .db-sidebar {
    width: 230px !important;
    min-width: 230px !important;
    background: #111118 !important;
    background-color: #111118 !important;
    border-right: 1px solid #1e1e2a;
    display: flex !important;
    flex-direction: column !important;
    flex-shrink: 0 !important;
    position: relative;
    height: 100vh;
  }
  .db-sidebar::after {
    content: '';
    position: absolute;
    top: 0; right: 0;
    width: 1px; height: 100%;
    background: linear-gradient(180deg, #c0392b33 0%, transparent 60%);
    pointer-events: none;
  }
 
  .db-logo {
    padding: 22px 20px 18px;
    border-bottom: 1px solid #1e1e2a;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .db-logo-icon {
    width: 36px; height: 36px;
    background: linear-gradient(135deg, #c0392b, #922b21);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
    flex-shrink: 0;
    box-shadow: 0 4px 12px #c0392b33;
  }
  .db-logo-text { font-size: 13px; font-weight: 600; color: #f0f0f5; line-height: 1.2; }
  .db-logo-sub { font-size: 11px; color: #4a4a5a; margin-top: 1px; }
 
  .db-nav {
    padding: 14px 10px;
    flex: 1 1 auto;
    overflow-y: auto;
    display: flex !important;
    flex-direction: column !important;
  }
  .db-nav-section {
    font-size: 10px; color: #3a3a4a;
    text-transform: uppercase; letter-spacing: 0.1em;
    padding: 10px 10px 6px;
    font-weight: 500;
    display: block !important;
    width: 100%;
  }
  .db-nav-item {
    display: flex !important;
    flex-direction: row !important;
    align-items: center !important;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 9px;
    color: #6a6a7a;
    cursor: pointer;
    font-size: 13px;
    font-weight: 400;
    margin-bottom: 2px;
    border: 1px solid transparent;
    transition: all 0.18s ease;
    background: none;
    width: 100% !important;
    text-align: left;
    min-width: 0;
  }
  .db-nav-item:hover { background: #18181f; color: #c0c0cc; }
  .db-nav-item.active {
    background: #1a0c0c;
    color: #e74c3c;
    border-color: #c0392b22;
  }
  .db-nav-item svg { width: 16px; height: 16px; flex-shrink: 0; }
  .db-nav-badge {
    margin-left: auto;
    background: #c0392b;
    color: #fff;
    font-size: 10px; font-weight: 600;
    padding: 2px 7px;
    border-radius: 20px;
    font-family: 'DM Mono', monospace;
  }
 
  .db-logout {
    margin: 10px;
    display: flex !important;
    flex-direction: row !important;
    align-items: center !important;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 9px;
    color: #5a5a6a;
    cursor: pointer;
    font-size: 13px;
    border: 1px solid #1e1e2a;
    background: none;
    width: calc(100% - 20px) !important;
    transition: all 0.18s ease;
    font-family: 'DM Sans', sans-serif;
    flex-shrink: 0;
  }
  .db-logout:hover { background: #1a0c0c; color: #e74c3c; border-color: #c0392b22; }
 
  /* ── MAIN ── */
  .db-main {
    flex: 1 1 0;
    min-width: 0;
    display: flex !important;
    flex-direction: column !important;
    overflow: hidden;
  }
 
  .db-topbar {
    height: 60px;
    background: #111118;
    border-bottom: 1px solid #1e1e2a;
    display: flex; align-items: center;
    padding: 0 28px; gap: 14px;
    flex-shrink: 0;
  }
  .db-topbar-title { font-size: 15px; font-weight: 600; color: #f0f0f5; flex: 1; }
  .db-topbar-date {
    font-size: 12px; color: #4a4a5a;
    font-family: 'DM Mono', monospace;
    display: flex; align-items: center; gap: 6px;
  }
  .db-topbar-date svg {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
  }
  .db-avatar {
    width: 34px; height: 34px;
    border-radius: 50%;
    background: linear-gradient(135deg, #c0392b, #922b21);
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 600; color: #fff;
    box-shadow: 0 0 0 2px #1e1e2a;
    cursor: pointer;
  }
 
  .db-content { flex: 1; overflow-y: auto; padding: 28px; }
 
  /* ── PAGE HEADER ── */
  .db-page-header {
    display: flex; align-items: flex-end; justify-content: space-between;
    margin-bottom: 24px;
  }
  .db-page-title { font-size: 22px; font-weight: 600; color: #f0f0f5; }
  .db-page-sub { font-size: 13px; color: #5a5a6a; margin-top: 3px; }
 
  /* ── METRICS ── */
  .db-metrics {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin-bottom: 24px;
  }
  .db-metric {
    background: #111118;
    border: 1px solid #1e1e2a;
    border-radius: 14px;
    padding: 18px 20px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.2s;
  }
  .db-metric:hover { border-color: #2e2e3e; }
  .db-metric::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, #c0392b, transparent);
    opacity: 0;
    transition: opacity 0.2s;
  }
  .db-metric:hover::before { opacity: 1; }
  .db-metric-top {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 14px;
  }
  .db-metric-label { font-size: 12px; color: #5a5a6a; font-weight: 500; }
  .db-metric-icon {
    width: 32px; height: 32px;
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
  }
  .db-metric-value { font-size: 26px; font-weight: 600; color: #f0f0f5; font-family: 'DM Mono', monospace; margin-bottom: 6px; }
  .db-metric-delta { font-size: 11px; display: flex; align-items: center; gap: 4px; }
  .db-delta-up { color: #27ae60; }
  .db-delta-down { color: #e74c3c; }
  .db-delta-neutral { color: #5a5a6a; }
 
  /* ── GRID ── */
  .db-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; }
 
  /* ── CARD ── */
  .db-card {
    background: #111118;
    border: 1px solid #1e1e2a;
    border-radius: 14px;
    overflow: hidden;
  }
  .db-card-head {
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid #1a1a24;
  }
  .db-card-title { font-size: 13px; font-weight: 600; color: #c0c0cc; }
  .db-card-action { font-size: 11px; color: #c0392b; cursor: pointer; font-weight: 500; }
  .db-card-body { padding: 16px 20px; }
 
  /* ── BARS ── */
  .db-bars { display: flex; align-items: flex-end; gap: 8px; height: 90px; }
  .db-bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; justify-content: flex-end; }
  .db-bar {
    width: 100%; border-radius: 5px 5px 0 0;
    background: #1e1e2a;
    transition: background 0.2s;
    cursor: pointer;
  }
  .db-bar.hi { background: linear-gradient(180deg, #e74c3c, #922b21); }
  .db-bar:hover { background: #c0392b44; }
  .db-bar.hi:hover { background: linear-gradient(180deg, #ff6b5b, #c0392b); }
  .db-bar-lbl { font-size: 10px; color: #3a3a4a; font-family: 'DM Mono', monospace; }
 
  /* ── PIE / LEGEND ── */
  .db-pie-wrap { display: flex; align-items: center; gap: 20px; }
  .db-legend { display: flex; flex-direction: column; gap: 10px; }
  .db-leg { display: flex; align-items: center; gap: 8px; font-size: 12px; color: #8a8a9a; }
  .db-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .db-leg-pct { margin-left: auto; font-family: 'DM Mono', monospace; font-size: 11px; color: #5a5a6a; }
 
  /* ── TABLE ── */
  .db-table-wrap {
    background: #111118;
    border: 1px solid #1e1e2a;
    border-radius: 14px;
    overflow: hidden;
    margin-bottom: 20px;
  }
  .db-table-head {
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid #1a1a24;
  }
  .db-table-title { font-size: 13px; font-weight: 600; color: #c0c0cc; }
  .db-table-search {
    display: flex; align-items: center; gap: 8px;
    background: #0b0b0f;
    border: 1px solid #1e1e2a;
    border-radius: 8px;
    padding: 6px 12px;
    font-size: 12px; color: #4a4a5a;
    cursor: text;
  }
 
  .db-table { width: 100%; border-collapse: collapse; }
  .db-table thead tr { border-bottom: 1px solid #1a1a24; }
  .db-table th {
    padding: 10px 20px;
    text-align: left;
    font-size: 10px; color: #4a4a5a;
    font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em;
    font-family: 'DM Mono', monospace;
  }
  .db-table td {
    padding: 13px 20px;
    border-bottom: 1px solid #16161e;
    color: #a0a0b0;
    font-size: 13px;
  }
  .db-table tbody tr:last-child td { border-bottom: none; }
  .db-table tbody tr { transition: background 0.15s; }
  .db-table tbody tr:hover td { background: #141420; }
 
  /* ── STATUS ── */
  .db-status {
    display: inline-flex; align-items: center; gap: 5px;
    font-size: 11px; padding: 3px 10px;
    border-radius: 20px; font-weight: 600;
    font-family: 'DM Mono', monospace;
  }
  .db-status::before { content: ''; width: 5px; height: 5px; border-radius: 50%; }
  .db-status.entregado { background: #0a1f12; color: #2ecc71; border: 1px solid #1a4d2a; }
  .db-status.entregado::before { background: #2ecc71; }
  .db-status.preparando { background: #1f1408; color: #f39c12; border: 1px solid #4d3210; }
  .db-status.preparando::before { background: #f39c12; }
  .db-status.pendiente { background: #1f0808; color: #e74c3c; border: 1px solid #4d1414; }
  .db-status.pendiente::before { background: #e74c3c; }
 
  /* ── INV FORM ── */
  .db-inv-form {
    display: flex; gap: 10px;
    background: #111118;
    border: 1px solid #1e1e2a;
    border-radius: 14px;
    padding: 16px 20px;
    margin-bottom: 20px;
    align-items: flex-end;
  }
  .db-field { display: flex; flex-direction: column; gap: 6px; flex: 1; }
  .db-field label { font-size: 11px; color: #5a5a6a; font-weight: 500; text-transform: uppercase; letter-spacing: 0.06em; }
  .db-input {
    background: #0b0b0f;
    border: 1px solid #1e1e2a;
    border-radius: 8px;
    padding: 9px 14px;
    font-size: 13px;
    color: #d4d4de;
    outline: none;
    font-family: 'DM Sans', sans-serif;
    transition: border-color 0.15s;
    width: 100%;
  }
  .db-input:focus { border-color: #c0392b; }
  .db-input::placeholder { color: #2e2e3e; }
 
  /* ── BUTTONS ── */
  .db-btn {
    padding: 9px 18px;
    border-radius: 8px;
    font-size: 13px; font-weight: 500;
    cursor: pointer;
    border: none;
    font-family: 'DM Sans', sans-serif;
    transition: all 0.15s ease;
    display: inline-flex; align-items: center; gap: 6px;
    white-space: nowrap;
  }
  .db-btn-primary {
    background: linear-gradient(135deg, #c0392b, #922b21);
    color: #fff;
    box-shadow: 0 2px 8px #c0392b33;
  }
  .db-btn-primary:hover { background: linear-gradient(135deg, #e74c3c, #c0392b); box-shadow: 0 4px 16px #c0392b44; }
  .db-btn-ghost {
    background: #111118;
    color: #6a6a7a;
    border: 1px solid #1e1e2a;
  }
  .db-btn-ghost:hover { background: #18181f; color: #c0c0cc; border-color: #2e2e3e; }
  .db-btn-danger {
    background: #1a0808;
    color: #e74c3c;
    border: 1px solid #3a1414;
    font-size: 12px; padding: 5px 12px;
  }
  .db-btn-danger:hover { background: #2a0e0e; }
 
  /* ── STOCK BADGE ── */
  .db-stock {
    display: inline-flex; align-items: center; gap: 4px;
    font-size: 11px; padding: 3px 9px;
    border-radius: 20px; font-weight: 600;
  }
  .db-stock.bajo { background: #1f0808; color: #e74c3c; border: 1px solid #4d1414; }
  .db-stock.medio { background: #1f1408; color: #f39c12; border: 1px solid #4d3210; }
  .db-stock.ok { background: #0a1f12; color: #2ecc71; border: 1px solid #1a4d2a; }
 
  /* ── REFRESH BTN ── */
  .db-refresh {
    display: flex; align-items: center; gap: 6px;
    padding: 7px 14px;
    background: #111118;
    border: 1px solid #1e1e2a;
    border-radius: 8px;
    color: #6a6a7a;
    font-size: 12px; font-weight: 500;
    cursor: pointer;
    transition: all 0.15s;
    font-family: 'DM Sans', sans-serif;
  }
  .db-refresh:hover { background: #18181f; color: #c0c0cc; border-color: #2e2e3e; }
 
  /* ── EMPTY ── */
  .db-empty {
    text-align: center;
    padding: 40px 20px;
    color: #3a3a4a;
    font-size: 13px;
  }
  .db-empty-icon { font-size: 32px; margin-bottom: 10px; display: block; }
 
  /* ── SCROLLBAR ── */
  .db-content::-webkit-scrollbar { width: 4px; }
  .db-content::-webkit-scrollbar-track { background: transparent; }
  .db-content::-webkit-scrollbar-thumb { background: #2e2e3e; border-radius: 4px; }
`;
 
// ─── ICONS (SVG inline) ───────────────────────────
const Icon = {
  dashboard: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  pedidos:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>,
  inventario:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>,
  config:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  logout:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  refresh:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>,
  plus:      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  trash:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>,
  calendar:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  search:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  promo:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>,
};
 
// ─── HELPERS ─────────────────────────────────────
const today = () => {
  const d = new Date();
  return d.toLocaleDateString("es-MX", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
};
 
const estadoStock = (stock) => {
  if (stock <= 5)  return { label: "Bajo",       cls: "bajo" };
  if (stock <= 15) return { label: "Medio",      cls: "medio" };
  return             { label: "Disponible", cls: "ok" };
};
 
// Pedidos demo para cuando el backend no responde
const PEDIDOS_DEMO = [
  { id: 1042, total: "185.00", cliente: "Ana Torres",   producto: "Pizza Pepperoni + refresco", estado: "entregado" },
  ];
 
export default function Dashboard({ onLogout }) {
  const [seccion,      setSeccion]      = useState("dashboard");
  const [pedidos,      setPedidos]      = useState(PEDIDOS_DEMO);
  const [inventario,   setInventario]   = useState([]);
  const [nuevo,        setNuevo]        = useState({ nombre: "", cantidad: "" });
  const [busqueda,     setBusqueda]     = useState("");
  const [promociones,  setPromociones]  = useState([]);
  const [nuevaPromo,   setNuevaPromo]   = useState({ nombre: "", sub: "", antes: "", ahora: "", tag: "" });
  const [editandoPromo,setEditandoPromo]= useState(null);
 
  // ── API calls ──
  const cargarPedidos = async () => {
    try {
      const res  = await fetch("http://34.122.128.173:5000/api/pedidos");
      const data = await res.json();
      setPedidos(data);
    } catch { /* usa datos demo */ }
  };
 
  const cargarInventario = async () => {
    try {
      const res  = await fetch("http://34.122.128.173:5000/api/inventario");
      const data = await res.json();
      setInventario(data);
    } catch { console.log("Sin conexión al backend"); }
  };
 
  const agregar = async () => {
    if (!nuevo.nombre || !nuevo.cantidad) return;
    try {
      await fetch("http://34.122.128.173:5000/api/inventario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre: nuevo.nombre, cantidad: nuevo.cantidad }),
      });
      setNuevo({ nombre: "", cantidad: "" });
      cargarInventario();
    } catch (e) { console.log(e); }
  };
 
  const eliminar = async (id) => {
    try {
      await fetch(`http://34.122.128.173:5000/api/inventario/${id}`, { method: "DELETE" });
      cargarInventario();
    } catch (e) { console.log(e); }
  };
 
  // ── Promociones API ──
  const cargarPromociones = async () => {
    try {
      const res  = await fetch("http://34.122.128.173:5000/api/promociones");
      const data = await res.json();
      setPromociones(data);
    } catch { console.log("Sin conexión al backend"); }
  };
 
  const agregarPromo = async () => {
    if (!nuevaPromo.nombre || !nuevaPromo.ahora) return;
    try {
      await fetch("http://34.122.128.173:5000/api/promociones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevaPromo),
      });
      setNuevaPromo({ nombre: "", sub: "", antes: "", ahora: "", tag: "" });
      cargarPromociones();
    } catch (e) { console.log(e); }
  };
 
  const guardarEdicion = async () => {
    if (!editandoPromo) return;
    try {
      await fetch(`http://34.122.128.173:5000/api/promociones/${editandoPromo.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editandoPromo),
      });
      setEditandoPromo(null);
      cargarPromociones();
    } catch (e) { console.log(e); }
  };
 
  const eliminarPromo = async (id) => {
    try {
      await fetch(`http://34.122.128.173:5000/api/promociones/${id}`, { method: "DELETE" });
      cargarPromociones();
    } catch (e) { console.log(e); }
  };
 
  useEffect(() => { cargarPedidos(); cargarInventario(); cargarPromociones(); }, []);
 
  // ── Nav items ──
  const navItems = [
    { key: "dashboard",   icon: Icon.dashboard,   label: "Dashboard"      },
    { key: "pedidos",     icon: Icon.pedidos,     label: "Pedidos",   badge: pedidos.filter(p => p.estado === "pendiente" || p.estado === "preparando").length || null },
    { key: "inventario",  icon: Icon.inventario,  label: "Inventario" },
    { key: "promociones", icon: Icon.promo,       label: "Promociones"    },
    { key: "config",      icon: Icon.config,      label: "Configuración"  },
  ];
 
  // ── filtered pedidos ──
  const pedidosFiltrados = pedidos.filter(p =>
    !busqueda ||
    String(p.id).includes(busqueda) ||
    (p.cliente || "").toLowerCase().includes(busqueda.toLowerCase())
  );
 
  // ── totales dashboard ──
  const totalVentas = pedidos.reduce((s, p) => s + parseFloat(p.total || 0), 0);
  const stockBajo   = inventario.filter(i => i.cantidad <= 5).length;
 
  return (
    <div className="db-root">
      <style>{styles}</style>
 
      {/* ── SIDEBAR ── */}
      <aside className="db-sidebar" style={{display:"flex",flexDirection:"column",width:"230px",minWidth:"230px",height:"100vh",flexShrink:0,background:"#111118",backgroundColor:"#111118"}}>
        <div className="db-logo" style={{justifyContent:"center",padding:"16px 20px"}}>
          <img src="/logo.png" alt="Pizza El Paisa" style={{width:"140px",height:"auto",objectFit:"contain"}} />
        </div>
 
        <nav className="db-nav" style={{display:"flex",flexDirection:"column",flex:1,overflowY:"auto",padding:"14px 10px"}}>
          <div className="db-nav-section">Principal</div>
          {navItems.map(item => (
            <button
              key={item.key}
              className={`db-nav-item${seccion === item.key ? " active" : ""}`}
              onClick={() => setSeccion(item.key)}
            >
              {item.icon}
              {item.label}
              {item.badge ? <span className="db-nav-badge">{item.badge}</span> : null}
            </button>
          ))}
        </nav>
 
        <button className="db-logout" onClick={onLogout}>
          {Icon.logout} Cerrar sesión
        </button>
      </aside>
 
      {/* ── MAIN ── */}
      <div className="db-main">
        {/* Topbar */}
        <header className="db-topbar">
          <div className="db-topbar-title">
            {navItems.find(n => n.key === seccion)?.label ?? "Dashboard"}
          </div>
          <div className="db-topbar-date">
            {Icon.calendar}&nbsp;{today()}
          </div>
          <div className="db-avatar">JG</div>
        </header>
 
        <div className="db-content">
 
          {/* ══════════════ DASHBOARD ══════════════ */}
          {seccion === "dashboard" && (
            <>
              <div className="db-page-header">
                <div>
                  <div className="db-page-title">Resumen del día</div>
                  <div className="db-page-sub">Última actualización: hace 2 min</div>
                </div>
                <button className="db-refresh" onClick={() => { cargarPedidos(); cargarInventario(); }}>
                  {Icon.refresh} Actualizar
                </button>
              </div>
 
              {/* Métricas */}
              <div className="db-metrics">
                <div className="db-metric">
                  <div className="db-metric-top">
                    <span className="db-metric-label">Ventas totales</span>
                    <div className="db-metric-icon" style={{ background: "#1a0c0c" }}>💰</div>
                  </div>
                  <div className="db-metric-value">${totalVentas.toLocaleString("es-MX", { minimumFractionDigits: 0 })}</div>
                  <div className="db-metric-delta db-delta-up">↑ 12% vs ayer</div>
                </div>
 
                <div className="db-metric">
                  <div className="db-metric-top">
                    <span className="db-metric-label">Pedidos</span>
                    <div className="db-metric-icon" style={{ background: "#0a1020" }}>🛒</div>
                  </div>
                  <div className="db-metric-value">{pedidos.length}</div>
                  <div className="db-metric-delta db-delta-up">↑ 5 más que ayer</div>
                </div>
 
                <div className="db-metric">
                  <div className="db-metric-top">
                    <span className="db-metric-label">Ingredientes</span>
                    <div className="db-metric-icon" style={{ background: "#0a1a0a" }}>📦</div>
                  </div>
                  <div className="db-metric-value">{inventario.length}</div>
                  <div className="db-metric-delta db-delta-neutral">En inventario</div>
                </div>
 
                <div className="db-metric">
                  <div className="db-metric-top">
                    <span className="db-metric-label">Stock bajo</span>
                    <div className="db-metric-icon" style={{ background: "#1a0808" }}>⚠️</div>
                  </div>
                  <div className="db-metric-value">{stockBajo}</div>
                  <div className={`db-metric-delta ${stockBajo > 0 ? "db-delta-down" : "db-delta-up"}`}>
                    {stockBajo > 0 ? "↓ Requiere atención" : "✓ Todo bien"}
                  </div>
                </div>
              </div>
 
              {/* Gráfica + Populares */}
              <div className="db-grid-2">
                <div className="db-card">
                  <div className="db-card-head">
                    <span className="db-card-title">Ventas semanales</span>
                    <span className="db-card-action">Ver reporte →</span>
                  </div>
                  <div className="db-card-body">
                    <div className="db-bars">
                      {[
                        { d: "Lun", h: 45 }, { d: "Mar", h: 60 },
                        { d: "Mié", h: 38 }, { d: "Jue", h: 72 },
                        { d: "Vie", h: 90, hi: true }, { d: "Sáb", h: 85 },
                        { d: "Dom", h: 55 },
                      ].map(b => (
                        <div className="db-bar-col" key={b.d}>
                          <div className={`db-bar${b.hi ? " hi" : ""}`} style={{ height: `${b.h}%` }} />
                          <span className="db-bar-lbl">{b.d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
 
                <div className="db-card">
                  <div className="db-card-head">
                    <span className="db-card-title">Productos populares</span>
                    <span className="db-card-action">Ver todo →</span>
                  </div>
                  <div className="db-card-body">
                    <div className="db-pie-wrap">
                      <svg width="90" height="90" viewBox="0 0 90 90">
                        <circle cx="45" cy="45" r="34" fill="none" stroke="#1a1a24" strokeWidth="16"/>
                        <circle cx="45" cy="45" r="34" fill="none" stroke="#c0392b" strokeWidth="16"
                          strokeDasharray="85 128" strokeDashoffset="-32" strokeLinecap="butt"/>
                        <circle cx="45" cy="45" r="34" fill="none" stroke="#e74c3c" strokeWidth="16"
                          strokeDasharray="51 128" strokeDashoffset="-117" strokeLinecap="butt"/>
                        <circle cx="45" cy="45" r="34" fill="none" stroke="#7b241c" strokeWidth="16"
                          strokeDasharray="34 128" strokeDashoffset="-168" strokeLinecap="butt"/>
                        <text x="45" y="49" textAnchor="middle" fill="#f0f0f5" fontSize="11" fontWeight="500" fontFamily="DM Mono">Top 3</text>
                      </svg>
                      <div className="db-legend">
                        {[
                          { color: "#c0392b", label: "Pepperoni", pct: "40%" },
                          { color: "#e74c3c", label: "Hawaiana",  pct: "25%" },
                          { color: "#7b241c", label: "Veggie",    pct: "17%" },
                        ].map(l => (
                          <div className="db-leg" key={l.label}>
                            <div className="db-dot" style={{ background: l.color }} />
                            {l.label}
                            <span className="db-leg-pct">{l.pct}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
 
              {/* Tabla pedidos recientes */}
              <div className="db-table-wrap">
                <div className="db-table-head">
                  <span className="db-table-title">Pedidos recientes</span>
                </div>
                <table className="db-table">
                  <thead>
                    <tr>
                      <th>#ID</th><th>Cliente</th><th>Producto</th>
                      <th>Total</th><th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pedidos.slice(0, 5).map(p => (
                      <tr key={p.id}>
                        <td style={{ fontFamily: "'DM Mono', monospace", color: "#5a5a6a" }}>#{p.id}</td>
                        <td style={{ color: "#d4d4de" }}>{p.cliente ?? "—"}</td>
                        <td>{p.producto ?? "—"}</td>
                        <td style={{ fontFamily: "'DM Mono', monospace", color: "#d4d4de" }}>${parseFloat(p.total).toFixed(0)}</td>
                        <td>
                          <span className={`db-status ${p.estado ?? "pendiente"}`}>
                            {p.estado === "entregado" ? "Entregado" : p.estado === "preparando" ? "Preparando" : "Pendiente"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
 
          {/* ══════════════ PEDIDOS ══════════════ */}
          {seccion === "pedidos" && (
            <>
              <div className="db-page-header">
                <div>
                  <div className="db-page-title">Pedidos</div>
                  <div className="db-page-sub">{pedidos.length} pedidos en total</div>
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                  <div className="db-table-search">
                    {Icon.search}
                    <input
                      style={{ background: "none", border: "none", outline: "none", color: "#d4d4de", fontSize: "12px", fontFamily: "inherit", width: "160px" }}
                      placeholder="Buscar por ID o cliente..."
                      value={busqueda}
                      onChange={e => setBusqueda(e.target.value)}
                    />
                  </div>
                  <button className="db-refresh" onClick={cargarPedidos}>
                    {Icon.refresh} Actualizar
                  </button>
                </div>
              </div>
 
              <div className="db-table-wrap">
                <table className="db-table">
                  <thead>
                    <tr>
                      <th>#ID</th><th>Cliente</th><th>Producto</th>
                      <th>Total</th><th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pedidosFiltrados.length === 0 ? (
                      <tr><td colSpan={5} className="db-empty">
                        <span className="db-empty-icon">🔍</span>
                        Sin resultados
                      </td></tr>
                    ) : pedidosFiltrados.map(p => (
                      <tr key={p.id}>
                        <td style={{ fontFamily: "'DM Mono', monospace", color: "#5a5a6a" }}>#{p.id}</td>
                        <td style={{ color: "#d4d4de" }}>{p.cliente ?? "—"}</td>
                        <td>{p.producto ?? "—"}</td>
                        <td style={{ fontFamily: "'DM Mono', monospace", color: "#d4d4de" }}>${parseFloat(p.total).toFixed(2)}</td>
                        <td>
                          <span className={`db-status ${p.estado ?? "pendiente"}`}>
                            {p.estado === "entregado" ? "Entregado" : p.estado === "preparando" ? "Preparando" : "Pendiente"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
 
          {/* ══════════════ INVENTARIO ══════════════ */}
          {seccion === "inventario" && (
            <>
              <div className="db-page-header">
                <div>
                  <div className="db-page-title">Inventario</div>
                  <div className="db-page-sub">{inventario.length} ingredientes registrados</div>
                </div>
              </div>
 
              {/* Formulario agregar */}
              <div className="db-inv-form">
                <div className="db-field">
                  <label>Ingrediente</label>
                  <input
                    className="db-input"
                    placeholder="Ej: Harina, Queso, Pepperoni..."
                    value={nuevo.nombre}
                    onChange={e => setNuevo({ ...nuevo, nombre: e.target.value })}
                  />
                </div>
                <div className="db-field" style={{ maxWidth: "140px" }}>
                  <label>Cantidad (kg / u)</label>
                  <input
                    className="db-input"
                    type="number"
                    placeholder="0"
                    value={nuevo.cantidad}
                    onChange={e => setNuevo({ ...nuevo, cantidad: e.target.value })}
                  />
                </div>
                <button className="db-btn db-btn-primary" onClick={agregar}>
                  {Icon.plus} Agregar
                </button>
              </div>
 
              {/* Tabla */}
              <div className="db-table-wrap">
                <table className="db-table">
                  <thead>
                    <tr>
                      <th>#</th><th>Ingrediente</th><th>Cantidad</th>
                      <th>Estado</th><th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventario.length === 0 ? (
                      <tr><td colSpan={5} className="db-empty">
                        <span className="db-empty-icon">📦</span>
                        Sin ingredientes. Agrega el primero arriba.
                      </td></tr>
                    ) : inventario.map((item, i) => {
                      const st = estadoStock(item.cantidad);
                      return (
                        <tr key={item.id}>
                          <td style={{ fontFamily: "'DM Mono', monospace", color: "#3a3a4a" }}>{i + 1}</td>
                          <td style={{ color: "#d4d4de", fontWeight: 500 }}>{item.nombre}</td>
                          <td style={{ fontFamily: "'DM Mono', monospace" }}>{item.cantidad}</td>
                          <td><span className={`db-stock ${st.cls}`}>{st.label}</span></td>
                          <td>
                            <button className="db-btn db-btn-danger" onClick={() => eliminar(item.id)}>
                              {Icon.trash} Eliminar
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
 
          {/* ══════════════ PROMOCIONES ══════════════ */}
          {seccion === "promociones" && (
            <>
              <div className="db-page-header">
                <div>
                  <div className="db-page-title">Promociones</div>
                  <div className="db-page-sub">{promociones.length} promociones activas</div>
                </div>
              </div>
 
              {/* Formulario agregar / editar */}
              <div className="db-inv-form" style={{ flexWrap: "wrap" }}>
                <div className="db-field">
                  <label>Nombre</label>
                  <input className="db-input" placeholder="Ej: Pepperoni"
                    value={editandoPromo ? editandoPromo.nombre : nuevaPromo.nombre}
                    onChange={e => editandoPromo
                      ? setEditandoPromo({ ...editandoPromo, nombre: e.target.value })
                      : setNuevaPromo({ ...nuevaPromo, nombre: e.target.value })} />
                </div>
                <div className="db-field">
                  <label>Descripción</label>
                  <input className="db-input" placeholder="Ej: Mediana + Refresco"
                    value={editandoPromo ? editandoPromo.sub : nuevaPromo.sub}
                    onChange={e => editandoPromo
                      ? setEditandoPromo({ ...editandoPromo, sub: e.target.value })
                      : setNuevaPromo({ ...nuevaPromo, sub: e.target.value })} />
                </div>
                <div className="db-field" style={{ maxWidth: "110px" }}>
                  <label>Precio antes</label>
                  <input className="db-input" type="number" placeholder="170"
                    value={editandoPromo ? editandoPromo.antes : nuevaPromo.antes}
                    onChange={e => editandoPromo
                      ? setEditandoPromo({ ...editandoPromo, antes: e.target.value })
                      : setNuevaPromo({ ...nuevaPromo, antes: e.target.value })} />
                </div>
                <div className="db-field" style={{ maxWidth: "110px" }}>
                  <label>Precio ahora</label>
                  <input className="db-input" type="number" placeholder="149"
                    value={editandoPromo ? editandoPromo.ahora : nuevaPromo.ahora}
                    onChange={e => editandoPromo
                      ? setEditandoPromo({ ...editandoPromo, ahora: e.target.value })
                      : setNuevaPromo({ ...nuevaPromo, ahora: e.target.value })} />
                </div>
                <div className="db-field" style={{ maxWidth: "120px" }}>
                  <label>Etiqueta</label>
                  <input className="db-input" placeholder="12% off"
                    value={editandoPromo ? editandoPromo.tag : nuevaPromo.tag}
                    onChange={e => editandoPromo
                      ? setEditandoPromo({ ...editandoPromo, tag: e.target.value })
                      : setNuevaPromo({ ...nuevaPromo, tag: e.target.value })} />
                </div>
                {editandoPromo ? (
                  <div style={{ display: "flex", gap: "8px", alignItems: "flex-end" }}>
                    <button className="db-btn db-btn-primary" onClick={guardarEdicion}>
                      ✓ Guardar
                    </button>
                    <button className="db-btn db-btn-ghost" onClick={() => setEditandoPromo(null)}>
                      Cancelar
                    </button>
                  </div>
                ) : (
                  <button className="db-btn db-btn-primary" onClick={agregarPromo} style={{ alignSelf: "flex-end" }}>
                    {Icon.plus} Agregar
                  </button>
                )}
              </div>
 
              {/* Tabla */}
              <div className="db-table-wrap">
                <table className="db-table">
                  <thead>
                    <tr>
                      <th>#</th><th>Nombre</th><th>Descripción</th>
                      <th>Antes</th><th>Ahora</th><th>Etiqueta</th><th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {promociones.length === 0 ? (
                      <tr><td colSpan={7} className="db-empty">
                        <span className="db-empty-icon">🏷️</span>
                        Sin promociones. Agrega la primera arriba.
                      </td></tr>
                    ) : promociones.map((p, i) => (
                      <tr key={p.id}>
                        <td style={{ fontFamily: "'DM Mono', monospace", color: "#3a3a4a" }}>{i + 1}</td>
                        <td style={{ color: "#d4d4de", fontWeight: 500 }}>{p.nombre}</td>
                        <td style={{ color: "#6a6a7a" }}>{p.sub}</td>
                        <td style={{ fontFamily: "'DM Mono', monospace", textDecoration: "line-through", color: "#5a5a6a" }}>${p.antes}</td>
                        <td style={{ fontFamily: "'DM Mono', monospace", color: "#e74c3c", fontWeight: 600 }}>${p.ahora}</td>
                        <td>
                          <span style={{
                            background: "#c0392b22", color: "#e74c3c",
                            border: "1px solid #c0392b44",
                            fontSize: "11px", padding: "3px 10px",
                            borderRadius: "20px", fontWeight: 600
                          }}>{p.tag}</span>
                        </td>
                        <td style={{ display: "flex", gap: "8px" }}>
                          <button className="db-btn db-btn-ghost" style={{ fontSize: "11px", padding: "5px 12px" }}
                            onClick={() => setEditandoPromo({ ...p })}>
                            ✏️ Editar
                          </button>
                          <button className="db-btn db-btn-danger" onClick={() => eliminarPromo(p.id)}>
                            {Icon.trash} Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
 
          {/* ══════════════ CONFIG ══════════════ */}
          {seccion === "config" && (
            <>
              <div className="db-page-header">
                <div>
                  <div className="db-page-title">Configuración</div>
                  <div className="db-page-sub">Ajustes generales del sistema</div>
                </div>
              </div>
              <div className="db-card" style={{ maxWidth: "500px" }}>
                <div className="db-card-head">
                  <span className="db-card-title">Información del negocio</span>
                </div>
                <div className="db-card-body" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div className="db-field">
                    <label>Nombre del negocio</label>
                    <input className="db-input" defaultValue="Pizza El Paisa" />
                  </div>
                  <div className="db-field">
                    <label>Dirección</label>
                    <input className="db-input" placeholder="Calle, número, colonia..." />
                  </div>
                  <div className="db-field">
                    <label>Teléfono</label>
                    <input className="db-input" placeholder="+52 442 000 0000" />
                  </div>
                  <button className="db-btn db-btn-primary" style={{ alignSelf: "flex-start" }}>
                    Guardar cambios
                  </button>
                </div>
              </div>
            </>
          )}
 
        </div>
      </div>
    </div>
  );
}