
//esperar a que el DOM este cargado antes de ejecutar el codigo
document.addEventListener("DOMContentLoaded", function() {

    //1. CONFIGURACIÓN DEL IDIOMA
    //obtener los parametros del URL
    const urlParams = new URLSearchParams(window.location.search);
    //usar ES por defecto
    const idioma = urlParams.get("lang") || "ES";
    //guardar configuracion del idioma seleccionado
    let configActual;
    if (idioma === "EN") {
        configActual = configEN;
    } else if (idioma === "PT") {
        configActual = configPT;
    } else {
        configActual = config;
    }

    //2. SELECCIONAR EL PERFIL SEGÚN EL CI DE LA URL

    //obtener CI del url
    
    const ciBuscado = urlParams.get("ci");
    let perfilActual

    if (ciBuscado === "25013703") {
        perfilActual = profile_25013703;
    } else if (ciBuscado === "29765263") {
        perfilActual = profile_29765263;
    } else if (ciBuscado === "14444733") {
        perfilActual = profile_14444733;
    } else {
        //si no hay CI en la URL se carga mi perfil por defecto
        perfilActual = profile_25013703;
    }

    //si el eprfil no se cargo se detiene la ejecucion
    if (!perfilActual) {
        console.error("No se pudo cargar el perfil correspondiente.");
        return;
    }

    //3. FUNCIÓN AUXILIAR PARA MANEJAR PLURALES
    //recibe un arreglo de valores y los textos de configuracion.
    //devuelve la etiqueta correcta (singular/plural) y los valores unidos.
    function obtenerTexto(arregloValores, textosConfig) {

        if (!arregloValores || arregloValores.length === 0) {
            return { etiqueta: "", valor: "" };
        }

         // Si hay 1 elemento, usa textosConfig[0] (singular). Si hay más, textosConfig[1] (plural)
        const etiqueta = arregloValores.length === 1 ? textosConfig[0] : textosConfig[1];
        // Une los valores con una coma y un espacio
        const valor = arregloValores.join(", ");
        return { etiqueta, valor }; 

    }

    //4.COLOCAR LOS DATOS DE PERFIL EN EL HTML
    
    /*titulo de la pestana del navegador */
    document.getElementById("titulo").innerText = perfilActual.name;
     // Nombre y descripción
    document.getElementById("nombre-p").innerText = perfilActual.name;
    document.getElementById("descripcion-p").innerText = perfilActual.description;
    /*foto la versión Small por defecto y Big para pantallas grandes*/
    document.getElementById("foto-small").src = `${perfilActual.ci}/${perfilActual.ci}Small${perfilActual.image_ext}`;
    document.getElementById("foto-big").srcset = `${perfilActual.ci}/${perfilActual.ci}Big${perfilActual.image_ext}`;

    //color 
    document.getElementById("etiq-color").innerText = configActual.color + ":";
    document.getElementById("valor-color").innerText = perfilActual.color;

    //libro (singular o plural) 
    const libro = obtenerTexto(perfilActual.book, configActual.book);
    document.getElementById("etiq-book").innerText = libro.etiqueta + ":";
    document.getElementById("valor-book").innerText = libro.valor;

    //musica (singular o plural) 
     const musica = obtenerTexto(perfilActual.music, configActual.music);
    document.getElementById("etiq-music").innerText = musica.etiqueta + ":";
    document.getElementById("valor-music").innerText = musica.valor;

    //videojuego (singular o plural)
    const videojuego = obtenerTexto(perfilActual.video_game, configActual.video_game);
    document.getElementById("etiq-video_game").innerText = videojuego.etiqueta + ":";
    document.getElementById("valor-video_game").innerText = videojuego.valor;

    //lenguajes 
    document.getElementById("etiq-language").innerText = configActual.language + ":";
    document.getElementById("valor-language").innerText = perfilActual.language.join(", ");

    //correo electronico 
    const textoContacto = document.getElementById("texto-contacto");
    const emailLink = document.getElementById("email");
    //Configura el enlace con el correo real
    emailLink.href = `mailto:${perfilActual.email}`;
    emailLink.innerText = perfilActual.email;
    // Divide el mensaje justo donde dice "[email]"
    const partes = configActual.email.split("[email]");

    textoContacto.innerHTML = ""; // Limpia el contenedor
    textoContacto.append(partes[0], emailLink, partes[1] || "");
    
    //5.COLOCAR LOS TEXTOS DE HEADER Y FOOTER

    //logo 
    const logoLink = document.getElementById("logo");
        if (logoLink && configActual.site) {
            logoLink.href = `index.html?lang=${idioma}`; //
            logoLink.innerHTML = `${configActual.site[0]}<span class="ucv"> ${configActual.site[1]} </span>${configActual.site[2]}`;
        }
    //footer 
    const footerTexto = document.getElementById("footer-text");
        if (footerTexto) {
            footerTexto.innerText = configActual.copyRight;
        }
    //boton de busqueda
    const botonBusqueda = document.getElementById("boton");
        if (botonBusqueda) {
            botonBusqueda.innerText = configActual.search;
        }
    //Campo oculto para mantener el idioma al buscar desde el perfil
    const inputLangOculto = document.getElementById("input-lang-oculto");
        if (inputLangOculto) {
        inputLangOculto.value = idioma;
    }

    //6. MENÚ DESPLEGABLE (HAMBURGUESA) EN MÓVILES

    const menuBarras = document.getElementById("menu-barras");
    const headerPrincipal = document.getElementById("header-principal");

    if (menuBarras && headerPrincipal) {
        menuBarras.addEventListener("click", function() {
             // Alterna la clase "mostrar-menu" en el header para mostrar/ocultar
            headerPrincipal.classList.toggle("mostrar-menu");
        });
    }

});