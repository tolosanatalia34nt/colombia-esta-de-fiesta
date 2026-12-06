
// ================================================
// TRADUCCIONES - COLOMBIA ESTÁ DE FIESTA
// PÁGINA PRINCIPAL
// ================================================

const traducciones = {
    "Colombia Está de Fiesta": "Colombia Is Celebrating",
    "Inicio": "Home",
    "Festividades": "Festivals",
    "Colombia": "Colombia",
    "Festividades destacadas": "Featured Festivals",
    "Todas": "All",
    "Caribe": "Caribbean",
    "Andina": "Andean",
    "Pacífica / Valle del Cauca": "Pacific / Valle del Cauca",

    "Carnaval de Barranquilla": "Barranquilla Carnival",
    "📍 Barranquilla, Atlántico": "📍 Barranquilla, Atlántico",
    "📅 Febrero": "📅 February",
    "Una de las celebraciones culturales más importantes de Colombia.": "One of Colombia's most important cultural celebrations.",

    "Carnaval de Negros y Blancos": "Blacks and Whites Carnival",
    "📍 Pasto, Nariño": "📍 Pasto, Nariño",
    "📅 Enero": "📅 January",
    "Una celebración de la diversidad cultural de la región andina.": "A celebration of the cultural diversity of the Andean region.",

    "Feria de las Flores": "Flower Festival",
    "📍 Medellín, Antioquia": "📍 Medellín, Antioquia",
    "📅 Julio - Agosto": "📅 July - August",
    "Una celebración que destaca la cultura silletera.": "A celebration that highlights the silletero tradition.",

    "Feria de Cali": "Cali Fair",
    "📍 Cali, Valle del Cauca": "📍 Cali, Valle del Cauca",
    "📅 Diciembre": "📅 December",
    "Una celebración relacionada con la salsa, el baile y la música.": "A celebration of salsa, dance and music.",

    "Festival de la Leyenda Vallenata": "Vallenato Legend Festival",
    "📍 Valledupar, Cesar": "📍 Valledupar, Cesar",
    "📅 Abril": "📅 April",
    "Festival dedicado a la música y cultura vallenata.": "A festival dedicated to vallenato music and culture.",

    "Ver más": "Learn more",

    "Mapa de Colombia con las principales festividades culturales": "Map of Colombia showing its main cultural festivals",
    "La diversidad cultural de Colombia se vive en sus festividades": "Colombia's cultural diversity comes alive through its festivals",

    "Calendario de festividades": "Festival Calendar",
    "Dom": "Sun",
    "Lun": "Mon",
    "Mar": "Tue",
    "Mié": "Wed",
    "Jue": "Thu",
    "Vie": "Fri",
    "Sáb": "Sat",
    "Festividades del mes": "Festivals this month",
    "Selecciona un mes para consultar sus celebraciones.": "Select a month to explore its celebrations.",

    "Comentarios": "Comments",
    "Que maravilloso": "How wonderful",
    "Que interesante": "How interesting",
    "Una reseña brillante": "A brilliant review",
    "Nombre": "Name",
    "Descripción": "Description",

    "Un país, muchas formas de celebrar.": "One country, many ways to celebrate.",
    "Idioma": "Language",

    "Enero": "January",
    "Febrero": "February",
    "Marzo": "March",
    "Abril": "April",
    "Mayo": "May",
    "Junio": "June",
    "Julio": "July",
    "Agosto": "August",
    "Septiembre": "September",
    "Octubre": "October",
    "Noviembre": "November",
    "Diciembre": "December",

    "No hay festividades destacadas registradas para este mes.": "There are no featured festivals listed for this month.",

    "Del 2 al 6 de enero (fechas tradicionales; confirmar agenda 2027)": "January 2–6 (traditional dates; confirm the 2027 schedule)",
    "Febrero o marzo, según el año": "February or March, depending on the year",
    "Generalmente en abril; las fechas varían cada año": "Usually in April; dates vary each year",
    "Generalmente en agosto": "Usually in August",
    "Tradicionalmente del 25 al 30 de diciembre": "Traditionally December 25–30",
    "Conocer más →": "Learn more →"
};

// ================================================
// CONSERVAR LOS TEXTOS ORIGINALES
// ================================================

const textosOriginales = new WeakMap();
const tituloOriginal = document.title;

// ================================================
// FUNCIÓN PARA CAMBIAR EL IDIOMA
// ================================================

function cambiarIdioma(idioma) {

    document.documentElement.lang = idioma;

    const recorrido = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        {
            acceptNode(nodo) {

                if (!nodo.nodeValue.trim()) {
                    return NodeFilter.FILTER_REJECT;
                }

                const padre = nodo.parentElement;

                if (
                    !padre ||
                    ["SCRIPT", "STYLE", "NOSCRIPT"].includes(padre.tagName)
                ) {
                    return NodeFilter.FILTER_REJECT;
                }

                return NodeFilter.FILTER_ACCEPT;
            }
        }
    );

    let nodo;

    while ((nodo = recorrido.nextNode())) {

        if (!textosOriginales.has(nodo)) {
            textosOriginales.set(nodo, nodo.nodeValue);
        }

        const original = textosOriginales.get(nodo);

        if (idioma === "es") {
            nodo.nodeValue = original;
            continue;
        }

        const limpio = original.replace(/\s+/g, " ").trim();

        // Traducción normal
        if (traducciones[limpio]) {

            const inicio = original.match(/^\s*/)[0];
            const final = original.match(/\s*$/)[0];

            nodo.nodeValue =
                inicio + traducciones[limpio] + final;

        }

        // Traducción del título dinámico del calendario
        else if (limpio.startsWith("Festividades de ")) {

            const mes = limpio.replace("Festividades de ", "");

            nodo.nodeValue = original.replace(
                "Festividades de " + mes,
                "Festivals in " + (traducciones[mes] || mes)
            );

        }
    }

    // Traducir título de la pestaña
    document.title =
        idioma === "en"
            ? traducciones[tituloOriginal] || tituloOriginal
            : tituloOriginal;

    // Guardar idioma seleccionado
    try {
        localStorage.setItem("idiomaPreferido", idioma);
    } catch (error) {
        console.log("No se pudo guardar el idioma.");
    }
}

// ================================================
// INICIAR SELECTOR DE IDIOMA
// ================================================

document.addEventListener("DOMContentLoaded", () => {

    const selector = document.getElementById("selector-idioma");

    if (!selector) {
        console.error("No se encontró el selector de idioma.");
        return;
    }

    let idiomaGuardado = "es";

    try {
        idiomaGuardado =
            localStorage.getItem("idiomaPreferido") || "es";
    } catch (error) {
        console.log("No se pudo recuperar el idioma.");
    }

    selector.value = idiomaGuardado;

    cambiarIdioma(idiomaGuardado);

    selector.addEventListener("change", (evento) => {
        cambiarIdioma(evento.target.value);
    });

});

// ================================================
// OBSERVAR CONTENIDO DINÁMICO
// ================================================

const observadorIdioma = new MutationObserver(() => {

    if (document.documentElement.lang === "en") {
        cambiarIdioma("en");
    }

});

observadorIdioma.observe(document.body, {
    childList: true,
    subtree: true
});

