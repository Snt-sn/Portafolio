const formulario = document.querySelector(".infoIngre form");
const cuerpoTabla = document.querySelector(".tablaInfo tbody");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nombre = document.querySelector("#nombre").value.trim();
  const email = document.querySelector("#email").value.trim();
  const contrasena = document.querySelector("#contraseña").value;
  const nivel = document.querySelector("#nivel").value;

  const privacidad = document.querySelector("#terminos-privacidad").checked;
  const derechos = document.querySelector("#terminos-derechos").checked;

  const idioma = document.querySelector('input[name="idioma"]:checked');

  if (nombre === "" || email === "" || contrasena === "" || nivel === "") {
    alert("Completa todos los campos");
    return;
  }
  if (!privacidad || !derechos) {
    alert("Debes aceptar los Términos de Privacidad y los Derechos de Uso");
    return;
  }
  if (!idioma) {
    alert("Selecciona un idioma");
    return;
  }

  const datos = [nombre, nivel, "Registrado"];

  const fila = document.createElement("tr");

  datos.forEach(function (dato) {
    const celda = document.createElement("td");
    celda.textContent = dato;
    fila.appendChild(celda);
  });

  cuerpoTabla.appendChild(fila);

  formulario.reset();
});

const botonMenu = document.querySelector(".menu-toggle");
const listaMenu = document.querySelector("#menu-principal ul");

botonMenu.addEventListener("click", function () {
  const abierto = listaMenu.classList.toggle("abierto");
  botonMenu.classList.toggle("activo");
  botonMenu.setAttribute("aria-expanded", abierto);
});

const enlaces = document.querySelectorAll("#menu-principal a");
enlaces.forEach(function (enlace) {
  enlace.addEventListener("click", function () {
    listaMenu.classList.remove("abierto");
    botonMenu.classList.remove("activo");
    botonMenu.setAttribute("aria-expanded", "false");
  });
});