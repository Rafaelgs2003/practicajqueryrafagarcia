"use strict";

$(function () {
    const $pista = $("#pista");
    const $encabezado = $("#estado");
    const $detalle = $("#detalle");
    const $anuncio = $("#anuncio");
    let estado = "inicio";
    let temporizador;
    let comienzo;

    function mostrar(nuevo, titulo, mensaje) {
        estado = nuevo;
        $pista.attr("data-estado", nuevo);
        $encabezado.text(titulo);
        $detalle.text(mensaje);
        $anuncio.text(titulo + ". " + mensaje);
    }
    function iniciarIntento() {
        mostrar("espera", "Espera…", "No pulses todavía.");
        const retardo = 1500 + Math.floor(Math.random() * 3001);
        temporizador = setTimeout(function () {
            mostrar("senal", "¡Ahora!", "Pulsa inmediatamente.");
            comienzo = performance.now();
        }, retardo);
    }
    $pista.on("click", function () {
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
});
