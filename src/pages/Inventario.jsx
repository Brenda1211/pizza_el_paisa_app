import { useState, useEffect } from "react";

export default function Inventario() {
  const [items, setItems] = useState([]);
  const [nuevo, setNuevo] = useState({ nombre: "", cantidad: "" });

  const cargar = () => {
    fetch("http://34.122.128.173:5000/api/inventario")
      .then((r) => r.json())
      .then(setItems);
  };

  useEffect(() => { cargar(); }, []);

  const agregar = async () => {
    if (!nuevo.nombre || !nuevo.cantidad) return;
    await fetch("http://34.122.128.173:5000/api/inventario", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevo),
    });
    setNuevo({ nombre: "", cantidad: "" });
    cargar();
  };

  const eliminar = async (id) => {
    await fetch(`http://34.122.128.173:5000/api/inventario/${id}`, { method: "DELETE" });
    cargar();
  };

  const estado = (cantidad) => {
    if (cantidad <= 5) return "🔴 Bajo";
    if (cantidad <= 15) return "🟡 Medio";
    return "🟢 En stock";
  };

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h3>🍕 Pizza</h3>
        <p>Inventario</p>
      </div>
      <div className="content">
        <h2>Inventario</h2>
        <div style={{ marginBottom: "15px" }}>
          <input placeholder="Ingrediente" value={nuevo.nombre}
            onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })} />
          <input type="number" placeholder="Cantidad" value={nuevo.cantidad}
            onChange={(e) => setNuevo({ ...nuevo, cantidad: e.target.value })} />
          <button onClick={agregar}>Agregar</button>
        </div>
        <table border="1" width="100%">
          <thead>
            <tr><th>Ingrediente</th><th>Cantidad</th><th>Estado</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.nombre}</td>
                <td>{item.cantidad}</td>
                <td>{estado(item.cantidad)}</td>
                <td><button onClick={() => eliminar(item.id)}>❌</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}