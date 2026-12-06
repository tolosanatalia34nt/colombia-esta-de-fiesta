// Menú desplegable de navegación para la página principal.
// Se abre al entrar con el cursor (mouseover) y se cierra al salir (mouseout).
document.addEventListener("DOMContentLoaded", () => {
    const menu = document.getElementById("menuExplorar");
    const boton = menu?.querySelector(".menu-desplegable-boton");

    if (!menu || !boton) return;

    let temporizadorCierre;

    const abrirMenu = () => {
        window.clearTimeout(temporizadorCierre);
        menu.classList.add("abierto");
        boton.setAttribute("aria-expanded", "true");
    };

    const cerrarMenu = () => {
        menu.classList.remove("abierto");
        boton.setAttribute("aria-expanded", "false");
    };

    const programarCierre = () => {
        window.clearTimeout(temporizadorCierre);
        temporizadorCierre = window.setTimeout(cerrarMenu, 300);
    };

    menu.addEventListener("mouseover", abrirMenu);
    menu.addEventListener("mouseout", (evento) => {
        if (!menu.contains(evento.relatedTarget)) programarCierre();
    });

    // Permite usar el menú con teclado y pantallas táctiles.
    boton.addEventListener("click", () => {
        const estaAbierto = menu.classList.toggle("abierto");
        boton.setAttribute("aria-expanded", String(estaAbierto));
    });

    menu.addEventListener("focusin", abrirMenu);
    menu.addEventListener("focusout", (evento) => {
        if (!menu.contains(evento.relatedTarget)) programarCierre();
    });

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
            window.clearTimeout(temporizadorCierre);
            cerrarMenu();
            boton.focus();
        }
    });
});
