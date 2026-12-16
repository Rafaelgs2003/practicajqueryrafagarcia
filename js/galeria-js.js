"use strict";

const zona = document.querySelector("#galeria");
const formulario = document.querySelector("#controles");
const color = document.querySelector("#color");
const aviso = document.querySelector("#aviso");

function anunciar(texto) {
    aviso.textContent = texto;
}
function actualizarColor() {
    document.body.style.setProperty("--choice", color.value);
}
function pintar(tarjeta, indice) {
    const pez = Peces.especies[indice];
    tarjeta.dataset.especie = indice;
    tarjeta.querySelector("img").src = "imagenes/" + pez.archivo;
    tarjeta.querySelector("img").alt = "Ilustración: " + pez.nombre;
    tarjeta.querySelector("h2").textContent = pez.nombre;
    tarjeta.querySelector('[data-accion="cambiar"]').setAttribute("aria-label", "Cambiar imagen de " + pez.nombre);
    tarjeta.querySelector('[data-accion="borrar"]').setAttribute("aria-label", "Borrar tarjeta de " + pez.nombre);
}
function añadir(indice) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    // Contenido fijo; los valores de la especie se insertan por separado.
    tarjeta.innerHTML = '<div class="imagen-pez"><img width="170" height="120" alt=""></div><div class="pie-tarjeta"><h2></h2><div class="acciones"><button type="button" data-accion="cambiar">Cambiar</button><button type="button" class="secundario" data-accion="borrar">Borrar</button></div></div>';
    pintar(tarjeta, indice);
    zona.append(tarjeta);
}
function restablecer() {
    zona.replaceChildren();
    color.value = Peces.colorInicial;
    actualizarColor();
    Peces.iniciales.forEach(añadir);
}

color.addEventListener("input", actualizarColor);
formulario.addEventListener("submit", evento => {
    evento.preventDefault();
    const indice = Peces.alAzar();
    añadir(indice);
    anunciar("Tarjeta añadida: " + Peces.especies[indice].nombre + ".");
});
document.querySelector("#restablecer").addEventListener("click", () => {
    restablecer();
    anunciar("Galería restablecida.");
});
// Delegación: un solo listener también atiende las tarjetas añadidas después.
zona.addEventListener("click", evento => {
    const boton = evento.target.closest("button[data-accion]");
    if (!boton || !zona.contains(boton)) return;
    const tarjeta = boton.closest(".tarjeta");
    if (boton.dataset.accion === "cambiar") {
        const indice = Peces.alAzar(Number(tarjeta.dataset.especie));
        pintar(tarjeta, indice);
        anunciar("Nueva imagen: " + Peces.especies[indice].nombre + ".");
    } else {
        const destino = (tarjeta.nextElementSibling || tarjeta.previousElementSibling)?.querySelector("button");
        const nombre = tarjeta.querySelector("h2").textContent;
        tarjeta.remove();
        (destino || formulario.querySelector('[type="submit"]')).focus();
        anunciar("Tarjeta borrada: " + nombre + ".");
    }
});
restablecer();
