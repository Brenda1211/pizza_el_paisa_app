import { useState } from "react";

import Inicio from "./pages/Inicio";
import Menu from "./pages/Menu";
import Carrito from "./pages/Carrito";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Inventario from "./pages/Inventario";

import "./App.css";

function App() {

  const [vista, setVista] = useState("inicio");
  const [carrito, setCarrito] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);

  // ─── AGREGAR AL CARRITO ─────────────────────
  const agregarAlCarrito = (pizza) => {

    const existe = carrito.find(
      p => p.id === pizza.id
    );

    if (existe) {

      setCarrito(
        carrito.map(p =>
          p.id === pizza.id
            ? {
                ...p,
                cantidad: p.cantidad + 1
              }
            : p
        )
      );

    } else {

      setCarrito([
        ...carrito,
        {
          ...pizza,
          cantidad: 1
        }
      ]);

    }

  };

  // ─── LOGIN ADMIN ────────────────────────────
  const handleLoginAdmin = () => {
    setIsAdmin(true);
    setVista("admin");
  };

  // ─── LOGOUT ─────────────────────────────────
  const handleLogout = () => {
    setIsAdmin(false);
    setVista("inicio");
  };

  // ─── CAMBIO DE VISTAS ───────────────────────
  const renderVista = () => {

    switch (vista) {

      case "menu":
        return (
          <Menu agregar={agregarAlCarrito} />
        );

      case "carrito":
        return (
          <Carrito
            carrito={carrito}
            setCarrito={setCarrito}
          />
        );

      case "login":
        return (
          <Login
            onLoginAdmin={handleLoginAdmin}
          />
        );

      case "admin":
        return (
          <Dashboard
            onLogout={handleLogout}
          />
        );

      case "inventario":
        return (
          <Inventario />
        );

      default:
        return (
          <Inicio setVista={setVista} />
        );

    }

  };

  // ─── SI ES ADMIN ────────────────────────────
  if (isAdmin) {
    return (
      <>
        {renderVista()}
      </>
    );
  }

  // ─── APP PRINCIPAL ──────────────────────────
  return (

    <div className="app">

      <nav className="navbar">

        {/* LOGO */}
        <div
          className="logo"
          onClick={() => setVista("inicio")}
        >

          <img
            src="/logo.png"
            alt="Pizza El Paisa"
          />

        </div>

        {/* BOTONES */}
        <div className="nav-links">

          <button
            onClick={() => setVista("inicio")}
          >
            Inicio
          </button>

          <button
            onClick={() => setVista("menu")}
          >
            Menú
          </button>

          <button
            className="carrito-btn"
            onClick={() => setVista("carrito")}
          >
            🛒 {carrito.length}
          </button>

          <button
            onClick={() => setVista("login")}
          >
            Acceso
          </button>

        </div>

      </nav>

      {/* CONTENIDO */}
      {renderVista()}

    </div>

  );

}

export default App;