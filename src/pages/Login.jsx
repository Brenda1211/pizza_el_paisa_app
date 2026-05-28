import { useState } from "react";
import { FaUser, FaLock, FaPizzaSlice } from "react-icons/fa";
import "../styles/login.css";

export default function Login({ onLoginAdmin }) {

  const [form, setForm] = useState({
    usuario: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await fetch(
        "http://34.122.128.173/api/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(form),
        }
      );

      const data = await res.json();

      if (data.admin === true) {

        setError("");

        onLoginAdmin();

      } else {

        setError("Usuario o contraseña incorrectos");

      }

    } catch (err) {

      console.log(err);

      setError("No se pudo conectar al servidor");

    }

  };

  return (

    <div className="login-container">

      <div className="login-overlay"></div>

      <div className="login-box">

        <div className="login-header">

          <FaPizzaSlice className="pizza-icon" />

          <h1>PIZZA EL PAISA</h1>

          <p>Sistema Administrativo</p>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="input-group">

            <FaUser className="icon" />

            <input
              type="text"
              placeholder="Usuario"
              value={form.usuario}
              onChange={(e) =>
                setForm({
                  ...form,
                  usuario: e.target.value,
                })
              }
              required
            />

          </div>

          <div className="input-group">

            <FaLock className="icon" />

            <input
              type="password"
              placeholder="Contraseña"
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
              required
            />

          </div>

          <button type="submit" className="login-btn">
            Ingresar
          </button>

        </form>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

      </div>

    </div>

  );

}