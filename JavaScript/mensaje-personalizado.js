// Muestra un saludo personalizado de acuerdo con la hora local del visitante.
document.addEventListener("DOMContentLoaded", function () {
    const mensaje = document.getElementById("mensajeHorario");
    const selectorIdioma = document.getElementById("selector-idioma");

    if (!mensaje) return;

    function actualizarMensaje() {
        const hora = new Date().getHours();
        const idioma = selectorIdioma ? selectorIdioma.value : "es";

        let saludoES;
        let saludoEN;

        if (hora >= 5 && hora < 12) {
            saludoES = "¡Buenos días! Bienvenido a Colombia Está de Fiesta. Descubre nuestras tradiciones y celebraciones.";
            saludoEN = "Good morning! Welcome to Colombia Está de Fiesta. Discover our traditions and celebrations.";
        } else if (hora >= 12 && hora < 18) {
            saludoES = "¡Buenas tardes! Bienvenido a Colombia Está de Fiesta. Explora la riqueza cultural de nuestro país.";
            saludoEN = "Good afternoon! Welcome to Colombia Está de Fiesta. Explore the cultural richness of our country.";
        } else {
            saludoES = "¡Buenas noches! Bienvenido a Colombia Está de Fiesta. Déjate llevar por la cultura colombiana.";
            saludoEN = "Good evening! Welcome to Colombia Está de Fiesta. Enjoy the colors and culture of Colombia.";
        }

        mensaje.textContent = idioma === "en" ? saludoEN : saludoES;
    }

    actualizarMensaje();
    if (selectorIdioma) selectorIdioma.addEventListener("change", actualizarMensaje);
    // Actualiza el saludo si la página permanece abierta y cambia la franja horaria.
    window.setInterval(actualizarMensaje, 60000);
});
