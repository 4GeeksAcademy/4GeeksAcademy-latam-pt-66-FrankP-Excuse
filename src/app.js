import "bootstrap";
import "./style.css";

// 1. Datos (Fuera de la función para que sea más limpio)
const quien = ['El perro', 'Mi abuela', 'Un alien', 'El cartero', 'Un dinosaurio con corbata'];
const accion = ['se comió', 'orinó', 'aplastó', 'rompió', 'teletransportó'];
const que = ['mi tarea', 'mi teléfono', 'el coche', 'mi dignidad'];
const cuando = ['antes de la clase', 'mientras dormía', 'durante el almuerzo', 'mientras rezaba'];

// 2. Lógica reutilizable
const obtenerAleatorio = (lista) => lista[Math.floor(Math.random() * lista.length)];

window.onload = () => {
  // 3. Generación limpia
  const excusaGenerada = `${obtenerAleatorio(quien)} ${obtenerAleatorio(accion)} ${obtenerAleatorio(que)} ${obtenerAleatorio(cuando)}`;

  // 4. Inyección en el HTML
  const elementoExcusa = document.getElementById("excuse");
  if (elementoExcusa) {
    elementoExcusa.innerHTML = excusaGenerada;
  }
};