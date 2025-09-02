import "./mystyles.scss";
import logoImg from "./content/logo.png"

const divElement = document.createElement("div");
divElement.classList.add("container");

const messageElement = document.createElement("p");
messageElement.classList.add("title");
messageElement.textContent = "¡Hola Mundo!";

const subMessageElement = document.createElement("p");
subMessageElement.classList.add("subtitle");
subMessageElement.textContent = "Laboratorio 4 - Bundling - Webpack";

const imgContainer = document.createElement("img");
imgContainer.classList.add("imgContainer");
imgContainer.src = logoImg;


divElement.appendChild(messageElement);
divElement.appendChild(subMessageElement);

document.body.appendChild(divElement);
divElement.appendChild(imgContainer);
