
const perfilBasico = {
  nombre: "Daniel",
  apellido: "Vila",
  email: "danivila-25@hotmail.com",
  ciudad: "Bucaramanga",
  pais: "Colombia"
};

const perfilExtendido = {
  email: "danivila-25@hotmail.com",
  telefono: "322 426 0652",
  ciudad: "Bucaramanga",
  pais: "Colombia",
  ocupacion: "Estudiante de programacion"
};

const perfilFinal = { ...perfilBasico, ...perfilExtendido };

const { nombre, ciudad } = perfilFinal;


console.log("perfilBasico:", perfilBasico);
console.log("perfilExtendido:", perfilExtendido);
console.log("perfilFinal:", perfilFinal);
console.log(`Usuario: ${nombre} ${perfilFinal.apellido} — Ubicación: ${ciudad}`);
