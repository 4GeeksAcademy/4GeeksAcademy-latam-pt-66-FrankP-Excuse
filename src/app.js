import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  // 1. Listas de palabras
  let quien = ['El perro', 'Mi abuela', 'Un alien', 'El cartero', 'Un dinosaurio con corbata'];
  let accion = ['se comió', 'orinó', 'aplastó', 'rompió', 'teletransportó'];
  let que = ['mi tarea', 'mi teléfono', 'el coche', 'mi dignidad'];
  let cuando = ['antes de la clase', 'mientras dormía', 'durante el almuerzo', 'mientras rezaba'];

  // 2. Tu función de ayuda para el azar
  function obtenerIndiceAleatorio(lista) {
    return Math.floor(Math.random() * lista.length);
  }

  // 3. Generamos la excusa usando la función para cada arreglo
  // Usamos "Template Literals" (comillas ` `) para que sea más fácil de leer
  let excusaGenerada = `
    ${quien[obtenerIndiceAleatorio(quien)]} 
    ${accion[obtenerIndiceAleatorio(accion)]} 
    ${que[obtenerIndiceAleatorio(que)]} 
    ${cuando[obtenerIndiceAleatorio(cuando)]}
  `;

  // 4. Conectamos con el HTML
  // Buscamos el ID "excuse" y le asignamos el texto
  document.querySelector("#excuse").innerHTML = excusaGenerada;
};
