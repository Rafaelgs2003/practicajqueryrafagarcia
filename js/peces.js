/* Datos y reglas de selección comunes; cada versión gestiona el DOM por separado. */
const Peces = (() => {
    const especies = [
        { nombre: "Boga", archivo: "boga.svg" },
        { nombre: "Barbo", archivo: "barbo.svg" },
        { nombre: "Trucha", archivo: "trucha.svg" },
        { nombre: "Perca", archivo: "perca.svg" },
        { nombre: "Carpín", archivo: "carpin.svg" },
    ];
    function alAzar(excepto = -1) {
        const indices = especies.map((_, i) => i).filter(i => i !== excepto);
        return indices[Math.floor(Math.random() * indices.length)];
    }
    return { especies, alAzar, colorInicial: "#bfded1", iniciales: [0, 1, 2] };
})();
