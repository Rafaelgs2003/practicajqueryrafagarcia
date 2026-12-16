"use strict";

$(function () {
    const $zona = $("#galeria");
    const $formulario = $("#controles");
    const $color = $("#color");
    const $aviso = $("#aviso");

    function anunciar(texto) {
        $aviso.text(texto);
    }
    function actualizarColor() {
        $("body").css("--choice", $color.val());
    }
    function pintar($tarjeta, indice) {
        const pez = Peces.especies[indice];
        $tarjeta.attr("data-especie", indice);
        $tarjeta.find("img").attr({ src: "imagenes/" + pez.archivo, alt: "Ilustración: " + pez.nombre });
        $tarjeta.find("h2").text(pez.nombre);
        $tarjeta.find('[data-accion="cambiar"]').attr("aria-label", "Cambiar imagen de " + pez.nombre);
        $tarjeta.find('[data-accion="borrar"]').attr("aria-label", "Borrar tarjeta de " + pez.nombre);
    }
    function añadir(indice) {
        const $imagen = $("<img>", { width: 170, height: 120, alt: "" });
        const $media = $("<div>", { class: "imagen-pez" }).append($imagen);
        const $cambiar = $("<button>", { type: "button", "data-accion": "cambiar", text: "Cambiar" });
        const $borrar = $("<button>", { type: "button", class: "secundario", "data-accion": "borrar", text: "Borrar" });
        const $acciones = $("<div>", { class: "acciones" }).append($cambiar, $borrar);
        const $pie = $("<div>", { class: "pie-tarjeta" }).append($("<h2>"), $acciones);
        const $tarjeta = $("<article>", { class: "tarjeta" }).append($media, $pie);
        pintar($tarjeta, indice);
        $zona.append($tarjeta);
    }
    function restablecer() {
        $zona.empty();
        $color.val(Peces.colorInicial);
        actualizarColor();
        Peces.iniciales.forEach(añadir);
    }

    $color.on("input", actualizarColor);
    $formulario.on("submit", function (evento) {
        evento.preventDefault();
        const indice = Peces.alAzar();
        añadir(indice);
        anunciar("Tarjeta añadida: " + Peces.especies[indice].nombre + ".");
    });
    $("#restablecer").on("click", function () {
        restablecer();
        anunciar("Galería restablecida.");
    });
    $zona.on("click", "button[data-accion]", function () {
        const $boton = $(this);
        const $tarjeta = $boton.closest(".tarjeta");
        if ($boton.attr("data-accion") === "cambiar") {
            const indice = Peces.alAzar(Number($tarjeta.attr("data-especie")));
            pintar($tarjeta, indice);
            anunciar("Nueva imagen: " + Peces.especies[indice].nombre + ".");
        } else {
            const $vecina = $tarjeta.next().length ? $tarjeta.next() : $tarjeta.prev();
            const $destino = $vecina.length ? $vecina.find("button").first() : $formulario.find('[type="submit"]');
            const nombre = $tarjeta.find("h2").text();
            $tarjeta.remove();
            $destino.trigger("focus");
            anunciar("Tarjeta borrada: " + nombre + ".");
        }
    });
    restablecer();
});
