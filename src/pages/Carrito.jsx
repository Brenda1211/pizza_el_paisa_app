import { useState, useRef } from "react";
 
export default function Carrito({ carrito, setCarrito }) {
 
  const [ticket, setTicket] = useState(null);
  const [mostrarPago, setMostrarPago] = useState(false);
  const [efectivo, setEfectivo] = useState("");
  const [metodoPago, setMetodoPago] = useState("efectivo"); // 🔥 NUEVO
 
  const ticketRef = useRef();
 
  // ─────────────────────────────────────────────
  // AUMENTAR
  // ─────────────────────────────────────────────
  const aumentar = (id) => {
    setCarrito(
      carrito.map((p) =>
        p.id === id ? { ...p, cantidad: p.cantidad + 1 } : p
      )
    );
  };
 
  // ─────────────────────────────────────────────
  // DISMINUIR
  // ─────────────────────────────────────────────
  const disminuir = (id) => {
    setCarrito(
      carrito.map((p) =>
        p.id === id && p.cantidad > 1 ? { ...p, cantidad: p.cantidad - 1 } : p
      )
    );
  };
 
  // ─────────────────────────────────────────────
  // ELIMINAR
  // ─────────────────────────────────────────────
  const eliminar = (id) => {
    setCarrito(carrito.filter((p) => p.id !== id));
  };
 
  // ─────────────────────────────────────────────
  // TOTALES
  // ─────────────────────────────────────────────
  const subtotal = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );
 
  // 🔥 IVA solo si pagan con tarjeta
  const iva = metodoPago === "tarjeta" ? subtotal * 0.16 : 0;
 
  const total = subtotal + iva;
 
  const cambio = efectivo > 0 ? efectivo - total : 0;
 
  // ─────────────────────────────────────────────
  // PAGAR
  // ─────────────────────────────────────────────
  const pagar = async () => {
 
    // Solo validar efectivo si el método es efectivo
    if (metodoPago === "efectivo" && efectivo < total) {
      alert("Dinero insuficiente");
      return;
    }
 
    const fecha = new Date().toLocaleString();
    const folio = Math.floor(Math.random() * 999999);
    const copiaItems = [...carrito];
 
    try {
 
      await fetch("http://34.122.128.173:5000/api/pedidos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ total, items: copiaItems }),
      });
 
      // 🔥 GENERAR TICKET
      setTicket({
        items: copiaItems,
        subtotal,
        iva,
        total,
        efectivo,
        cambio,
        fecha,
        folio,
        metodoPago, // 🔥 NUEVO
      });
 
      // 🔥 LIMPIAR
      setCarrito([]);
      setMostrarPago(false);
      setEfectivo("");
      setMetodoPago("efectivo");
 
      setTimeout(() => {
        imprimirTicket();
      }, 500);
 
    } catch (error) {
      console.log(error);
      alert("Error al guardar pedido");
    }
 
  };
 
  // ─────────────────────────────────────────────
  // IMPRIMIR
  // ─────────────────────────────────────────────
  const imprimirTicket = () => {
 
    const contenido = ticketRef.current.innerHTML;
    const ventana = window.open("", "", "width=400,height=700");
 
    ventana.document.write(`
      <html>
      <head>
        <title>Ticket</title>
        <style>
          body{ font-family:monospace; padding:20px; }
          h2,p{ text-align:center; }
          .ticket-row{ display:flex; justify-content:space-between; margin:6px 0; }
          hr{ border:none; border-top:1px dashed #000; margin:10px 0; }
          button{ display:none; }
          img{ display:block; margin:auto; }
        </style>
      </head>
      <body>${contenido}</body>
      </html>
    `);
 
    ventana.document.close();
    ventana.print();
 
  };
 
  return (
 
    <div className="cart-container">
 
      <div className="cart-box">
 
        <h1 className="cart-title">🛒 Tu Pedido</h1>
 
        {carrito.length === 0 && !ticket && (
          <div className="empty-cart">
            <h2>🍕 Tu carrito está vacío</h2>
            <p>Agrega algo delicioso</p>
          </div>
        )}
 
        {/* ───────────────────────── */}
        {/* PRODUCTOS                */}
        {/* ───────────────────────── */}
 
        {carrito.map((item) => (
          <div className="cart-card" key={item.id}>
 
            <div className="cart-info">
              <h3>{item.nombre}</h3>
              <p>${item.precio} c/u</p>
            </div>
 
            <div className="cart-actions">
 
              <div className="quantity-box">
                <button onClick={() => disminuir(item.id)}>-</button>
                <span>{item.cantidad}</span>
                <button onClick={() => aumentar(item.id)}>+</button>
              </div>
 
              <h3>${(item.precio * item.cantidad).toFixed(2)}</h3>
 
              <button className="delete-btn" onClick={() => eliminar(item.id)}>
                ✕
              </button>
 
            </div>
 
          </div>
        ))}
 
        {/* ───────────────────────── */}
        {/* TOTALES                  */}
        {/* ───────────────────────── */}
 
        {carrito.length > 0 && (
          <div className="cart-footer">
 
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
 
            {/* 🔥 IVA solo si es tarjeta */}
            {iva > 0 && (
              <div className="summary-row">
                <span>IVA</span>
                <span>${iva.toFixed(2)}</span>
              </div>
            )}
 
            <div className="total-box">
              <span>Total</span>
              <h2>${total.toFixed(2)}</h2>
            </div>
 
            <button className="pay-btn" onClick={() => setMostrarPago(true)}>
              💳 Proceder al Pago
            </button>
 
          </div>
        )}
 
        {/* ───────────────────────── */}
        {/* MODAL PAGO               */}
        {/* ───────────────────────── */}
 
        {mostrarPago && (
          <div className="payment-modal">
            <div className="payment-box">
 
              <h2>💵 Cobrar Pedido</h2>
 
              <p>Total: <strong>${total.toFixed(2)}</strong></p>
 
              {/* 🔥 SELECTOR DE MÉTODO */}
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  className={metodoPago === "efectivo" ? "confirm-btn" : "cancel-btn"}
                  onClick={() => setMetodoPago("efectivo")}
                >
                  💵 Efectivo
                </button>
                <button
                  className={metodoPago === "tarjeta" ? "confirm-btn" : "cancel-btn"}
                  onClick={() => setMetodoPago("tarjeta")}
                >
                  💳 Tarjeta
                </button>
              </div>
 
              {/* 🔥 INPUT SOLO EN EFECTIVO */}
              {metodoPago === "efectivo" && (
                <input
                  type="number"
                  placeholder="Dinero recibido"
                  value={efectivo}
                  onChange={(e) => setEfectivo(Number(e.target.value))}
                />
              )}
 
              {metodoPago === "efectivo" && efectivo > 0 && (
                <div className="change-box">
                  <h3>Cambio</h3>
                  <span>${cambio.toFixed(2)}</span>
                </div>
              )}
 
              <div className="payment-buttons">
                <button className="cancel-btn" onClick={() => setMostrarPago(false)}>
                  Cancelar
                </button>
                <button className="confirm-btn" onClick={pagar}>
                  Confirmar Pago
                </button>
              </div>
 
            </div>
          </div>
        )}
 
        {/* ───────────────────────── */}
        {/* TICKET                   */}
        {/* ───────────────────────── */}
 
        {ticket && (
          <div className="ticket" ref={ticketRef}>
 
            <div style={{ textAlign: "center" }}>
              <img src="/logo.png" alt="Logo" style={{ width: "120px", marginBottom: "10px" }} />
            </div>
 
            <p>Ticket #{ticket.folio}</p>
            <p>{ticket.fecha}</p>
 
            <hr />
 
            {ticket.items.map((item, i) => (
              <div className="ticket-row" key={i}>
                <span>{item.nombre} x{item.cantidad}</span>
                <span>${(item.precio * item.cantidad).toFixed(2)}</span>
              </div>
            ))}
 
            <hr />
 
            <div className="ticket-row">
              <strong>Subtotal</strong>
              <strong>${ticket.subtotal.toFixed(2)}</strong>
            </div>
 
            {/* 🔥 IVA solo si fue tarjeta */}
            {ticket.iva > 0 && (
              <div className="ticket-row">
                <strong>IVA</strong>
                <strong>${ticket.iva.toFixed(2)}</strong>
              </div>
            )}
 
            <div className="ticket-row">
              <strong>Total</strong>
              <strong>${ticket.total.toFixed(2)}</strong>
            </div>
 
            {/* 🔥 Pagó y Cambio solo si fue efectivo */}
            {ticket.metodoPago === "efectivo" && (
              <>
                <div className="ticket-row">
                  <strong>Pagó</strong>
                  <strong>${ticket.efectivo}</strong>
                </div>
                <div className="ticket-row">
                  <strong>Cambio</strong>
                  <strong>${ticket.cambio.toFixed(2)}</strong>
                </div>
              </>
            )}
 
            <hr />
 
            <p className="thanks">¡Gracias por su compra!</p>
 
            <button className="print-btn" onClick={imprimirTicket}>
              🖨️ Imprimir Ticket
            </button>
 
          </div>
        )}
 
      </div>
 
    </div>
 
  );
 
}