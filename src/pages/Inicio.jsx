import { useEffect, useState } from "react";
import imgPepperoni from "../assets/pizzass/PEPPERONI.jpg";
import imgHawaiana from "../assets/pizzass/HAWAIANA.jpg";
import img4Quesos from "../assets/pizzass/4 QUESOS.jpg";
 
// Imágenes locales de respaldo por nombre de pizza
const IMAGENES_LOCALES = {
  "Pepperoni": imgPepperoni,
  "Hawaiana":  imgHawaiana,
  "4 Quesos":  img4Quesos,
};
 
// Promociones por defecto si el backend no responde
const PROMOS_DEMO = [
  
];
 
export default function Inicio({ setVista }) {
  const [promos, setPromos] = useState(PROMOS_DEMO);
 
  useEffect(() => {
    fetch("http://34.122.128.173:5000/api/promociones")
      .then(r => r.json())
      .then(data => {
        if (data && data.length > 0) {
          // Asigna imagen local si no tiene imagen_url
          const conImagenes = data.map(p => ({
            ...p,
            img: p.imagen_url || IMAGENES_LOCALES[p.nombre] || imgPepperoni,
          }));
          setPromos(conImagenes);
        }
      })
      .catch(() => { /* usa demo */ });
  }, []);
 
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#0f0f0f", color: "#fff", minHeight: "100vh" }}>
 
      {/* HERO */}
      <div style={{
        position: "relative",
        minHeight: "85vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "linear-gradient(135deg, #0f0f0f 0%, #1a0a00 50%, #0f0f0f 100%)"
      }}>
        <div style={{
          position: "absolute", top: "-100px", right: "-100px",
          width: "500px", height: "500px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(220,38,38,0.15) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />
        <div style={{
          position: "absolute", bottom: "-50px", left: "30%",
          width: "300px", height: "300px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(251,146,60,0.08) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />
 
        <div style={{
          position: "relative", zIndex: 1,
          maxWidth: "1200px", margin: "0 auto", padding: "80px 32px",
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px",
          alignItems: "center", width: "100%"
        }}>
          <div>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(220,38,38,0.15)", border: "1px solid rgba(220,38,38,0.4)",
              color: "#f87171", padding: "8px 18px", borderRadius: "999px",
              fontSize: "13px", fontWeight: 600, letterSpacing: "0.5px",
              marginBottom: "28px"
            }}>
              🔥 Recién salidas del horno
            </span>
 
            <h1 style={{
              fontSize: "clamp(48px, 7vw, 88px)",
              fontWeight: 900, lineHeight: 1.0,
              margin: "0 0 24px",
              textTransform: "uppercase",
              letterSpacing: "-2px"
            }}>
              La pizza<br />
              <span style={{ color: "#dc2626" }}>perfecta</span><br />
              te espera
            </h1>
 
            <p style={{
              fontSize: "17px", color: "#a1a1aa",
              lineHeight: 1.7, maxWidth: "420px", marginBottom: "40px"
            }}>
              Ingredientes frescos, masa artesanal y sabores que no olvidarás.
            </p>
 
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <button
                onClick={() => setVista("menu")}
                style={{
                  background: "#dc2626", color: "#fff",
                  border: "none", padding: "16px 36px",
                  borderRadius: "12px", fontSize: "16px", fontWeight: 700,
                  cursor: "pointer", letterSpacing: "0.3px",
                  transition: "all 0.2s",
                  boxShadow: "0 4px 24px rgba(220,38,38,0.4)"
                }}
                onMouseEnter={e => { e.target.style.background = "#b91c1c"; e.target.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.target.style.background = "#dc2626"; e.target.style.transform = "translateY(0)"; }}
              >
                Ordenar ahora →
              </button>
              <button
                onClick={() => setVista("menu")}
                style={{
                  background: "transparent", color: "#fff",
                  border: "1.5px solid rgba(255,255,255,0.2)", padding: "16px 36px",
                  borderRadius: "12px", fontSize: "16px", fontWeight: 600,
                  cursor: "pointer", transition: "all 0.2s"
                }}
                onMouseEnter={e => { e.target.style.borderColor = "rgba(255,255,255,0.5)"; e.target.style.background = "rgba(255,255,255,0.06)"; }}
                onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.2)"; e.target.style.background = "transparent"; }}
              >
                Ver menú
              </button>
            </div>
 
            <div style={{ display: "flex", gap: "40px", marginTop: "48px" }}>
              {[
                { num: "50+", label: "Sabores" },
                { num: "4.9★", label: "Calificación" },
                { num: "30min", label: "Entrega" }
              ].map((s, i) => (
                <div key={i}>
                  <div style={{ fontSize: "26px", fontWeight: 800, color: "#fff" }}>{s.num}</div>
                  <div style={{ fontSize: "13px", color: "#71717a" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
 
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            <div style={{
              width: "100%", height: "420px", borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 0 60px rgba(220,38,38,0.15)"
            }}>
              <img
                src={imgPepperoni}
                alt="Pizza"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: "120px",
                background: "linear-gradient(to top, rgba(15,15,15,0.7), transparent)"
              }} />
            </div>
            <div style={{
              position: "absolute", bottom: "20px", left: "20px",
              background: "#18181b", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "16px", padding: "14px 20px",
              display: "flex", alignItems: "center", gap: "12px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.5)"
            }}>
              <span style={{ fontSize: "28px" }}>🍕</span>
              <div>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "#fff" }}>Orden lista</div>
                <div style={{ fontSize: "11px", color: "#71717a" }}>Listo en 28 min</div>
              </div>
            </div>
          </div>
        </div>
      </div>
 
      {/* PROMOCIONES — ahora dinámicas desde el backend */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 32px 40px" }}>
        <div style={{ marginBottom: "40px" }}>
          <p style={{ color: "#dc2626", fontWeight: 700, fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 8px" }}>
            Esta semana
          </p>
          <h2 style={{ fontSize: "42px", fontWeight: 900, margin: 0, textTransform: "uppercase", letterSpacing: "-1px" }}>
            Promociones
          </h2>
        </div>
 
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px"
        }}>
          {promos.map((promo, i) => (
            <div
              key={promo.id ?? i}
              onClick={() => setVista("menu")}
              style={{
                background: "#18181b", borderRadius: "20px",
                overflow: "hidden", cursor: "pointer",
                border: "1px solid rgba(255,255,255,0.06)",
                transition: "all 0.25s"
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.borderColor = "rgba(220,38,38,0.4)";
                e.currentTarget.style.boxShadow = "0 20px 60px rgba(220,38,38,0.15)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
                <img
                  src={promo.img || promo.imagen_url || imgPepperoni}
                  alt={promo.nombre}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
                <span style={{
                  position: "absolute", top: "14px", right: "14px",
                  background: "#dc2626", color: "#fff",
                  fontSize: "12px", fontWeight: 800, padding: "5px 12px",
                  borderRadius: "999px", letterSpacing: "0.5px"
                }}>
                  {promo.tag}
                </span>
              </div>
 
              <div style={{ padding: "20px 22px 22px" }}>
                <h3 style={{ margin: "0 0 4px", fontSize: "20px", fontWeight: 800 }}>
                  {promo.nombre}
                </h3>
                <p style={{ margin: "0 0 16px", color: "#71717a", fontSize: "14px" }}>
                  {promo.sub}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ color: "#71717a", textDecoration: "line-through", fontSize: "15px" }}>
                      ${promo.antes}
                    </span>
                    <span style={{ color: "#dc2626", fontSize: "24px", fontWeight: 900 }}>
                      ${promo.ahora}
                    </span>
                  </div>
                  <span style={{
                    color: "#a1a1aa", fontSize: "20px", fontWeight: 300,
                    background: "rgba(255,255,255,0.05)", width: "36px", height: "36px",
                    borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center"
                  }}>
                    →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
 
      {/* FAVORITAS */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 32px" }}>
        <div style={{ marginBottom: "40px" }}>
          <p style={{ color: "#dc2626", fontWeight: 700, fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 8px" }}>
            Top ventas
          </p>
          <h2 style={{ fontSize: "42px", fontWeight: 900, margin: 0, textTransform: "uppercase", letterSpacing: "-1px" }}>
            Favoritas
          </h2>
        </div>
 
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          {[
            { icon: "🍗", nombre: "Chicken Búfalo", desde: "$200", desc: "Pollo crujiente, salsa búfalo, cebolla morada" },
            { icon: "🍔", nombre: "Burgue Pizza", desde: "$250", desc: "Carne, queso cheddar, pepinillo, mostaza" },
            { icon: "🥩", nombre: "Bisteck", desde: "$320", desc: "Bisteck, cebolla, pimiento, salsa especial" }
          ].map((rec, i) => (
            <div
              key={i}
              onClick={() => setVista("menu")}
              style={{
                background: "#18181b", borderRadius: "18px", padding: "28px 24px",
                cursor: "pointer", border: "1px solid rgba(255,255,255,0.06)",
                display: "flex", flexDirection: "column", gap: "16px",
                transition: "all 0.25s"
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "#1f1f23";
                e.currentTarget.style.borderColor = "rgba(220,38,38,0.35)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "#18181b";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{
                width: "56px", height: "56px", borderRadius: "16px",
                background: "rgba(220,38,38,0.12)", border: "1px solid rgba(220,38,38,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "28px"
              }}>
                {rec.icon}
              </div>
              <div>
                <h3 style={{ margin: "0 0 6px", fontSize: "18px", fontWeight: 800 }}>{rec.nombre}</h3>
                <p style={{ margin: "0 0 14px", color: "#71717a", fontSize: "13px", lineHeight: 1.5 }}>{rec.desc}</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ color: "#dc2626", fontWeight: 800, fontSize: "18px" }}>Desde {rec.desde}</span>
                  <span style={{ color: "#52525b", fontSize: "18px" }}>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
 
      {/* TESTIMONIOS */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 32px 80px" }}>
        <div style={{ marginBottom: "40px" }}>
          <p style={{ color: "#dc2626", fontWeight: 700, fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 8px" }}>
            Opiniones
          </p>
          <h2 style={{ fontSize: "42px", fontWeight: 900, margin: 0, textTransform: "uppercase", letterSpacing: "-1px" }}>
            Clientes felices
          </h2>
        </div>
 
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          {[
            { nombre: "Carlos", comentario: "La mejor pizza que he probado.", inicial: "C" },
            { nombre: "Fernanda", comentario: "Entrega rápida y excelente sabor.", inicial: "F" },
            { nombre: "Miguel", comentario: "La app funciona increíble.", inicial: "M" }
          ].map((t, i) => (
            <div
              key={i}
              style={{
                background: "#18181b", borderRadius: "18px", padding: "28px 24px",
                border: "1px solid rgba(255,255,255,0.06)",
                display: "flex", flexDirection: "column", gap: "16px"
              }}
            >
              <div style={{ display: "flex", gap: "4px" }}>
                {[...Array(5)].map((_, si) => (
                  <span key={si} style={{ color: "#facc15", fontSize: "16px" }}>★</span>
                ))}
              </div>
              <p style={{
                margin: 0, fontSize: "16px", lineHeight: 1.7,
                color: "#d4d4d8", fontStyle: "italic"
              }}>
                "{t.comentario}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "4px" }}>
                <div style={{
                  width: "38px", height: "38px", borderRadius: "50%",
                  background: "rgba(220,38,38,0.2)", border: "1px solid rgba(220,38,38,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 800, fontSize: "15px", color: "#f87171"
                }}>
                  {t.inicial}
                </div>
                <span style={{ fontWeight: 700, fontSize: "15px" }}>{t.nombre}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
 
      {/* FOOTER */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.07)",
        background: "#0a0a0a"
      }}>
        <div style={{
          maxWidth: "1200px", margin: "0 auto", padding: "48px 32px",
          display: "flex", flexWrap: "wrap", justifyContent: "space-between",
          alignItems: "center", gap: "24px"
        }}>
          <div>
            <h2 style={{ margin: "0 0 6px", fontSize: "22px", fontWeight: 900 }}>🍕 Pizza El Paisa</h2>
            <p style={{ margin: 0, color: "#71717a", fontSize: "14px" }}>
              Sabor artesanal directo hasta tu puerta.
            </p>
          </div>
          <div style={{ display: "flex", gap: "32px", flexWrap: "wrap" }}>
            {[
              { icon: "📍", text: "Tequisquiapan" },
              { icon: "📞", text: "414 120 6212" },
              { icon: "🕒", text: "11 AM – 10 PM" }
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", color: "#a1a1aa", fontSize: "14px" }}>
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </footer>
 
    </div>
  );
}