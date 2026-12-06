


document.addEventListener("DOMContentLoaded", function () {

    const carpeta = "images/imagenes carrusel principal/";

    const imagenesCarrusel = [
        carpeta + "hero.jpg.jpg",
        carpeta + "Collage de destinos icónicos de Colombia.jpg.png",
        carpeta + "Colombia_ Sabores, Paisajes y Tradición.jpg.png",
        carpeta + "Fauna colombiana en paisaje tropical.jpg.png",
        carpeta + "Naturaleza muerta de Colombia.jpg.png"
    ];

    let indiceCarrusel = 0;
    let intervalo;

    const imagenSlider = document.getElementById("imagenSlider");
    const botonAnterior = document.querySelector(".slider-anterior");
    const botonSiguiente = document.querySelector(".slider-siguiente");

    if (!imagenSlider || !botonAnterior || !botonSiguiente) {
        console.error("No se encontraron los elementos del carrusel.");
        return;
    }

    function mostrarImagen(indice) {

        const nuevoIndice =
            (indice + imagenesCarrusel.length) % imagenesCarrusel.length;

        const nuevaImagen = new Image();

        nuevaImagen.onload = function () {
            indiceCarrusel = nuevoIndice;
            imagenSlider.src = imagenesCarrusel[indiceCarrusel];
            console.log("Imagen cargada:", imagenesCarrusel[indiceCarrusel]);
        };

        nuevaImagen.onerror = function () {
            console.error("Error al cargar:", imagenesCarrusel[nuevoIndice]);
        };

        nuevaImagen.src = imagenesCarrusel[nuevoIndice];
    }

    function iniciarCarrusel() {
        clearInterval(intervalo);

        intervalo = setInterval(function () {
            mostrarImagen(indiceCarrusel + 1);
        }, 5000);
    }

    botonAnterior.addEventListener("click", function () {
        mostrarImagen(indiceCarrusel - 1);
        iniciarCarrusel();
    });

    botonSiguiente.addEventListener("click", function () {
        mostrarImagen(indiceCarrusel + 1);
        iniciarCarrusel();
    });

    mostrarImagen(0);
    iniciarCarrusel();

});

