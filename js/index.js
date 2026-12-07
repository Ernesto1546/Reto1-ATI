
document.addEventListener("DOMContentLoaded", function() {

    const logoLink = document.getElementById("logo");
    if (logoLink && config.site) {
        logoLink.innerHTML = `${config.site[0]}<span class="ucv"> ${config.site[1]} </span>${config.site[2]}`;
    }

    const tituloSemestre = document.getElementById("titulo-semestre");
    if (tituloSemestre && config.semester) {
        tituloSemestre.innerText = config.semester;
    }

    const botonBusqueda = document.getElementById("boton");
    if (botonBusqueda && config.search) {
        botonBusqueda.innerText = config.search;
    }

    const footerTexto = document.getElementById("footer-text");
    if (footerTexto && config.copyRight) {
        footerTexto.innerText = config.copyRight;
    }
});

