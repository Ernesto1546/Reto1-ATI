
document.addEventListener("DOMContentLoaded", function() {

    const urlParams = new URLSearchParams(window.location.search);
    const idioma = urlParams.get("lang") || "ES";

    let configActual;
    if (idioma === "EN") {
        configActual = configEN;
    } else if (idioma === "PT") {
        configActual = configPT;
    } else {
        configActual = config;
    }





    /*obtener CI del url*/
    
    const ciBuscado = urlParams.get("ci");
    let perfilActual

    if (ciBuscado === "25013703") {
        perfilActual = profile_25013703;
    } else if (ciBuscado === "29765263") {
        perfilActual = profile_29765263;
    } else if (ciBuscado === "14444733") {
        perfilActual = profile_14444733;
    } else {
        perfilActual = profile_25013703;
    }


    if (!perfilActual) {
        console.error("No se pudo cargar el perfil correspondiente.");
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
    document.getElementById("titulo").innerText = perfilActual.name;

    document.getElementById("nombre-p").innerText = perfilActual.name;
    document.getElementById("descripcion-p").innerText = perfilActual.description;
    /*foto */
    document.getElementById("foto-small").src = `${perfilActual.ci}/${perfilActual.ci}Small${perfilActual.image_ext}`;
    document.getElementById("foto-big").srcset = `${perfilActual.ci}/${perfilActual.ci}Big${perfilActual.image_ext}`;

    /*color */
    document.getElementById("etiq-color").innerText = configActual.color + ":";
    document.getElementById("valor-color").innerText = perfilActual.color;

    /*libro (singular o plural) */
    const libro = obtenerTexto(perfilActual.book, configActual.book);
    document.getElementById("etiq-book").innerText = libro.etiqueta + ":";
    document.getElementById("valor-book").innerText = libro.valor;

    /*musica (singular o plural) */
     const musica = obtenerTexto(perfilActual.music, configActual.music);
    document.getElementById("etiq-music").innerText = musica.etiqueta + ":";
    document.getElementById("valor-music").innerText = musica.valor;

    /*videojuego (singular o plural)*/
    const videojuego = obtenerTexto(perfilActual.video_game, configActual.video_game);
    document.getElementById("etiq-video_game").innerText = videojuego.etiqueta + ":";
    document.getElementById("valor-video_game").innerText = videojuego.valor;

    /*lenguajes */
    document.getElementById("etiq-language").innerText = configActual.language + ":";
    document.getElementById("valor-language").innerText = perfilActual.language.join(", ");

    /*correo electronico */
    const textoContacto = configActual.email.replace("[email]", perfilActual.email);
    document.getElementById("texto-contacto").innerText = textoContacto;

    const emailLink = document.getElementById("email");
    emailLink.href = `mailto:${perfilActual.email}`;
    emailLink.innerText = perfilActual.email;
    
    /*logo */
    const logoLink = document.getElementById("logo");
        if (logoLink && configActual.site) {
            logoLink.innerHTML = `${configActual.site[0]}<span class="ucv"> ${configActual.site[1]} </span>${configActual.site[2]}`;
        }
    /*footer */
    const footerTexto = document.getElementById("footer-text");
        if (footerTexto) {
            footerTexto.innerText = configActual.copyRight;
        }
    /*boton de busqueda*/
    const botonBusqueda = document.getElementById("boton");
        if (botonBusqueda) {
            botonBusqueda.innerText = configActual.search;
        }
});