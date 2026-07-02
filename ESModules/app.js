import Estudiante from "./Estudiante.js";
let estudiante = new Estudiante();
estudiante.nombre = `Dario Cortez`;
estudiante.carrera = `ISW`;

console.log(estudiante.saludar());
console.log(estudiante.estudiar());
console.log(estudiante.verpromedio());
import * as clase from "./utils.js"
console.log(clase.pi)