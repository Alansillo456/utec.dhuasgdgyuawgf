alert("ADVERTENCIA: En este sitio encontrara un exceso de humo, fantasmadeas e hinchas de platence")

function creador() {
  alert(
    "Creador del sitio\n\n" +
    "Nombre: Alan Ortiz\n" +
    "Sitio: Recetas Maestro Splinter S.A.©\n" +
    "Proyecto de Potrero Digital\n" +
    "Año 2026"
  );
}

function cambiarfondo1() {
  const grisOscuro = "#1e1e1e";
  const textoClaro = "#f1f1f1";

  // Fondo principal e imagen del body
  document.body.style.setProperty("background-color", grisOscuro, "important");
  document.body.style.backgroundImage = "url('./imagenes/momofondo.jpg')";
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundRepeat = "no-repeat";
  document.body.style.setProperty("color", textoClaro, "important");

  // Selectores específicos: izquierda, derecha, bloques internos y tarjetas
  const selectores = [
    ".izquierda",
    ".derecha",
    ".introduccion",
    "#ingredientes",
    "#preparacion",
    ".tarjetas",
    ".tarjetas .card",
    ".tarjetas .card-body"
  ];

  const elementos = document.querySelectorAll(selectores.join(", "));

  elementos.forEach((elemento) => {
    elemento.style.setProperty("background-color", grisOscuro, "important");
    elemento.style.setProperty("color", textoClaro, "important");
  });
}
