
document.addEventListener("DOMContentLoaded", function() {
    /*obtener CI del url*/
    const urlParams = new URLSearchParams(window.location.search);
    const ciBuscado = urlParams.get("ci");

    if (typeof profile === "undefined") {
        console.error("No se cargó el profile.json");
        return;
    }

    function obtenerTexto(arregloValores, textosConfig) {

        if (!arregloValores || arregloValores.length === 0) {
            return { etiqueta: "", valor: "" };
        }

        /*singular o plural */
        const etiqueta = arregloValores.length === 1 ? textosConfig[0] : textosConfig[1];
        const valor = arregloValores.join(", ");
        return { etiqueta, valor };

    }

    /*colocar los datos de perfil en en html */
    /*nombre y descripcion */
    document.getElementById("nombre-p").innerText = profile.name;
    document.getElementById("descripcion-p").innerText = profile.description;
    /*foto */
    document.getElementById("foto-small").src = `${profile.ci}/${profile.ci}Small${profile.image_ext}`;
    document.getElementById("foto-big").srcset = `${profile.ci}/${profile.ci}Big${profile.image_ext}`;

    /*color */
    document.getElementById("etiq-color").innerText = config.color + ":";
    document.getElementById("valor-color").innerText = profile.color;

    /*libro (singular o plural) */
    const libro = obtenerTexto(profile.book, config.book);
    document.getElementById("etiq-book").innerText = libro.etiqueta + ":";
    document.getElementById("valor-book").innerText = libro.valor;

    /*musica (singular o plural) */
     const musica = obtenerTexto(profile.music, config.music);
    document.getElementById("etiq-music").innerText = musica.etiqueta + ":";
    document.getElementById("valor-music").innerText = musica.valor;

    /*videojuego (singular o plural)*/
    const videojuego = obtenerTexto(profile.video_game, config.video_game);
    document.getElementById("etiq-video_game").innerText = videojuego.etiqueta + ":";
    document.getElementById("valor-video_game").innerText = videojuego.valor;

    /*lenguajes */
    document.getElementById("etiq-language").innerText = config.language + ":";
    document.getElementById("valor-language").innerText = profile.language.join(", ");

    /*correo electronico */
    const textoContacto = config.email.replace("[email]", profile.email);
    document.getElementById("texto-contacto").innerText = textoContacto;

    const emailLink = document.getElementById("email");
    emailLink.href = `mailto:${profile.email}`;
    emailLink.innerText = profile.email;
    
    /*logo */
    const logoLink = document.getElementById("logo");
        if (logoLink && config.site) {
            logoLink.innerHTML = `${config.site[0]}<span class="ucv"> ${config.site[1]} </span>${config.site[2]}`;
        }
    /*footer */
    const footerTexto = document.getElementById("footer-text");
        if (footerTexto) {
            footerTexto.innerText = config.copyRight;
        }
    /*boton de busqueda*/
    const botonBusqueda = document.getElementById("boton");
        if (botonBusqueda) {
            botonBusqueda.innerText = config.search;
        }
});