import imgPepperoni from "../assets/pizzass/PEPPERONI.jpg";
import imgAmericana from "../assets/pizzass/AMERICANA.jpg";
import imgVegetariana from "../assets/pizzass/VEGETARIANA.jpg";
import imgMexicana from "../assets/pizzass/MEXICANA.jpg";
import imgHawaiana from "../assets/pizzass/HAWAIANA.jpg";
import img4Quesos from "../assets/pizzass/4 QUESOS.jpg";
import imgPepperoniEspecial from "../assets/pizzass/PEPPERONI ESPECIAL.jpg";
import imgChikenBufalo from "../assets/pizzass/CHIKENBUFALO.jpg";
import imgPastor from "../assets/pizzass/PASTOR.jpg";
import imgBurguePizza from "../assets/pizzass/BURGUEPIZZA.jpg";
import imgBisteck from "../assets/pizzass/BISTECK.jpg";
import imgPAPASALAFRANCESA from "../assets/pizzass/PAPASALAFRANCESA.jpg";

export default function Menu({ agregar }) {

  const pizzas = [
    {
      id: 1,
      nombre: "Pepperoni",
      img: imgPepperoni,
      tamanos: [
        { size: "MED", precio: 170 },
        { size: "GRA", precio: 220 },
        { size: "MEG", precio: 250 },
        { size: "MAX", precio: 340 }
      ]
    },
    {
      id: 2,
      nombre: "Americana",
      desc: "Salchicha, Chorizo, Jamón",
      img: imgAmericana,
      tamanos: [
        { size: "MED", precio: 170 },
        { size: "GRA", precio: 220 },
        { size: "MEG", precio: 250 },
        { size: "MAX", precio: 340 }
      ]
    },
    {
      id: 3,
      nombre: "Vegetariana",
      desc: "Chile Morrón, Aceitunas, Cebolla, Champiñones",
      img: imgVegetariana,
      tamanos: [
        { size: "MED", precio: 170 },
        { size: "GRA", precio: 220 },
        { size: "MEG", precio: 250 },
        { size: "MAX", precio: 340 }
      ]
    },
    {
      id: 4,
      nombre: "Mexicana",
      desc: "Salchicha, Chorizo, Chile Morrón, Cebolla",
      img: imgMexicana,
      tamanos: [
        { size: "MED", precio: 170 },
        { size: "GRA", precio: 220 },
        { size: "MEG", precio: 250 },
        { size: "MAX", precio: 340 }
      ]
    },
    {
      id: 5,
      nombre: "Hawaiana",
      desc: "Piña, Jamón",
      img: imgHawaiana,
      tamanos: [
        { size: "MED", precio: 170 },
        { size: "GRA", precio: 220 },
        { size: "MEG", precio: 250 },
        { size: "MAX", precio: 340 }
      ]
    },
    {
      id: 6,
      nombre: "4 Quesos",
      desc: "Parmesano, Mozarela, Manchego, Gouda",
      img: img4Quesos,
      tamanos: [
        { size: "MED", precio: 170 },
        { size: "GRA", precio: 220 },
        { size: "MEG", precio: 250 },
        { size: "MAX", precio: 340 }
      ]
    },
    {
      id: 7,
      nombre: "Pepperoni Especial",
      desc: "Pepperoni, Chile Morrón, Champiñones",
      img: imgPepperoniEspecial,
      tamanos: [
        { size: "MED", precio: 170 },
        { size: "GRA", precio: 220 },
        { size: "MEG", precio: 250 },
        { size: "MAX", precio: 340 }
      ]
    },
    {
      id: 8,
      nombre: "Chicken Búfalo",
      desc: "Chicken, Cebolla, Queso Americano, Tocino",
      img: imgChikenBufalo,
      tamanos: [
        { size: "MED", precio: 200 },
        { size: "GRA", precio: 280 },
        { size: "MEG", precio: 320 },
        { size: "MAX", precio: 340 }
      ]
    },
    {
      id: 9,
      nombre: "Pastor",
      desc: "Pastor, Cebolla, Piña",
      img: imgPastor,
      tamanos: [
        { size: "MED", precio: 200 },
        { size: "GRA", precio: 280 },
        { size: "MEG", precio: 320 },
        { size: "MAX", precio: 340 }
      ]
    },
    {
      id: 10,
      nombre: "Burgue Pizza",
      desc: "Carne, Queso Americano, Papas",
      img: imgBurguePizza,
      tamanos: [
        { size: "MED", precio: 200 },
        { size: "GRA", precio: 280 },
        { size: "MEG", precio: 320 },
        { size: "MAX", precio: 340 }
      ]
    },
    {
      id: 11,
      nombre: "Bisteck",
      desc: "Bisteck, Frijoles, Cebolla",
      img: imgBisteck,
      tamanos: [
        { size: "MED", precio: 200 },
        { size: "GRA", precio: 280 },
        { size: "MEG", precio: 320 },
        { size: "MAX", precio: 340 }
      ]
    },
    {
      id: 12,
      nombre: "PAPAS A LA FRANCESA",
      img: imgPAPASALAFRANCESA,
      tamanos: [
        { size: "ORDEN", precio: 60 }
      ]
    }
  ];

  return (
    <div className="container">

      <div className="section-header" style={{ marginTop: "8px" }}>
        <h2>Menú</h2>
        <span>{pizzas.length} variedades</span>
      </div>

      <div className="grid">
        {pizzas.map(p => (
          <div className="card" key={p.id}>
            <img src={p.img} alt={p.nombre} />

            <div className="card-body">
              <h3>{p.nombre}</h3>

              {p.desc && (
                <p className="desc">{p.desc}</p>
              )}

              <div className="tamanos">
                {p.tamanos.map((t, i) => (
                  <div className="tamano-row" key={i}>

                    <div className="tamano-info">
                      <span className="tamano-badge">
                        {t.size}
                      </span>

                      <span className="tamano-precio">
                        ${t.precio}
                      </span>
                    </div>

                    <button
                      className="btn-agregar"
                      onClick={() =>
                        agregar({
                          ...p,
                          ...t,
                          id: `${p.id}-${t.size}`
                        })
                      }
                    >
                      + Agregar
                    </button>

                  </div>
                ))}
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
}