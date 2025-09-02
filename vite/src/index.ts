// Creamos un elemento H1 con texto utilizando la API del DOM y ese H1 lo estilamos con CSSModules.

import styles from "./app.module.css";


const container = document.createElement("div");
container.className = styles.container;
document.body.appendChild(container);

const h1 = document.createElement("h1");
h1.textContent = "Hola Mundo desde el Laboratorio 4 con Vite 🚀";
h1.className = styles.titulo;
container.appendChild(h1);

const span = document.createElement("span");
span.textContent = "ℹ️ Revisa tu consola para conocer las variables de entorno";
span.className = styles.subtitulo;
container.appendChild(span);

console.log(`¿Dónde estamos?... Respuesta: ${import.meta.env.VITE_CLAVE}`);
