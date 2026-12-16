"use strict";

const pista = document.querySelector("#pista");
const encabezado = document.querySelector("#estado");
const detalle = document.querySelector("#detalle");
const anuncio = document.querySelector("#anuncio");
let estado = "inicio";
let temporizador;
let comienzo;

function mostrar(nuevo, titulo, mensaje) {
    estado = nuevo;
    pista.dataset.estado = nuevo;
    encabezado.textContent = titulo;
    detalle.textContent = mensaje;
    anuncio.textContent = titulo + ". " + mensaje;
}
function iniciarIntento() {
    mostrar("espera", "Espera…", "No pulses todavía.");
    const retardo = 1500 + Math.floor(Math.random() * 3001);
    temporizador = setTimeout(() => {
        mostrar("senal", "¡Ahora!", "Pulsa inmediatamente.");
        comienzo = performance.now();
    }, retardo);
}
pista.addEventListener("click", () => {
    if (estado === "espera") {
        clearTimeout(temporizador);
        mostrar("temprano", "Demasiado pronto", "Pulsa para intentarlo otra vez.");
    } else if (estado === "senal") {
        const ms = Math.round(performance.now() - comienzo);
        mostrar("resultado", ms + " ms", "Pulsa para un nuevo intento.");
    } else {
        iniciarIntento();
    }
});
