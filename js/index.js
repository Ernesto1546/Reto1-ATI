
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
    

    //2. CONFIGURACIÓN DE LOGO, TITULO DEL SEMESTRE, BOTON Y FOOTER

    //configuracion del logo
    const logoLink = document.getElementById("logo");
    if (logoLink && configActual.site) {
        logoLink.href = `index.html?lang=${idioma}`;//
        logoLink.innerHTML = `${configActual.site[0]}<span class="ucv"> ${configActual.site[1]} </span>${configActual.site[2]}`;
    }
    //titulo principal del listado
    const tituloSemestre = document.getElementById("titulo-semestre");
    if (tituloSemestre && configActual.semester) {
        tituloSemestre.innerText = configActual.semester;
    }
    //texto boton de busqueda
    const botonBusqueda = document.getElementById("boton");
    if (botonBusqueda && configActual.search) {
        botonBusqueda.innerText = configActual.search;
    }
    //texto para el footer
    const footerTexto = document.getElementById("footer-text");
    if (footerTexto && configActual.copyRight) {
        footerTexto.innerText = configActual.copyRight;
    }

    //3. GENERACIÓN DINÁMICA DE LAS TARJETAS DE ESTUDIANTES

    // Contenedor donde se insertarán las tarjetas
    const contenedorTarjetas = document.getElementById("tabla-estudiantes");
    //variable para mostrar el mensaje "no hay resultados"
    const mensajeVacio = document.getElementById("mensaje-vacio"); /**/
    //arreglo para guardas las tarjetas creadas
    let tarjetasHTML = []; /**/

    if (contenedorTarjetas && typeof profiles !== "undefined") {
        contenedorTarjetas.innerHTML = "";
        //recorrer la lista de perfiles
        profiles.forEach(function(perfil) {
            //crear el enlace
            const enlace = document.createElement("a");
         
            // el enlace incluye el parámetro de idioma para que se mantenga al cambiar de página
            enlace.href = `profile.html?ci=${perfil.ci}&lang=${idioma}`;
            //clase CSS para los estilos de las tarjetas
            enlace.classList.add("tarjeta-est");

            enlace.setAttribute("data-nombre", perfil.name.toLowerCase()); /**/
            //crea el contenedor <picture>
            const picture = document.createElement("picture");
            //crea el contenedor <source>
            const source = document.createElement("source");
            //funete para pantallas grandes
            source.media = "(min-width: 769px)";
            source.srcset = `${perfil.ci}/${perfil.ci}Big${perfil.image_ext}`;
            
            //crea el contenedor <img>
            const img = document.createElement("img");
            //imagen por defecto para movilles
            img.src = `${perfil.ci}/${perfil.ci}Small${perfil.image_ext}`;
            img.alt = perfil.name;
            //se agregan las imagenes a <picture>
            picture.appendChild(source);
            picture.appendChild(img);


            //crear el contenedor <div> para el nombre y la barra de color
            const infoDiv = document.createElement("div");
            infoDiv.classList.add("info-tar");
            //crear el contenedor <h3> para el nombre del estudiante
            const nombreH3 = document.createElement("h3");
            nombreH3.innerText = perfil.name;
            //crear el contenedor  <div> para la barra de color
            const colorBar = document.createElement("div");
            colorBar.classList.add("color-bar");

            //ensamblar la tarjeta
            infoDiv.appendChild(nombreH3);
            infoDiv.appendChild(colorBar);
            enlace.appendChild(picture);
            enlace.appendChild(infoDiv);

            //se agrega la tarjeta al contenedor principal
            contenedorTarjetas.appendChild(enlace);
            tarjetasHTML.push(enlace); /**/
      });

    }else{
      console.error("No se encontró el contenedor o la variable 'profiles' no está definida.");
    }


    //4. LOGICA DEL BUSCADOR    

    const inputBusqueda = document.getElementById("input-busqueda");
    if (inputBusqueda) {
        //evitar que el formulario recargue la pagina al presionar enter   
         const formBusqueda = document.getElementById("form-busqueda");
        if (formBusqueda) {
                formBusqueda.addEventListener("submit", function(e) {
                    e.preventDefault();
                });
            }
            //escuchar el evento "input" cada vez que el usuario escribe
            inputBusqueda.addEventListener("input", function() {
                //obtener el texto en minusculas y sin espacio en lo extremmos
                const query = inputBusqueda.value.toLowerCase().trim();
                let encontrados = 0;//contador de tarjetas
                //recorrer todas las tarjetas guardadas
                tarjetasHTML.forEach(function(tarjeta) {
                    const nombre = tarjeta.getAttribute("data-nombre");
                    //si el nombre incluye el texto buscado, se muestra
                    if (nombre.includes(query)) {
                        tarjeta.style.display = "flex"; // Mostrar
                        encontrados++;
                    } else {//si no coincide, no se muestra
                        tarjeta.style.display = "none";  
                    }
                });
                //si no se encontro ninguna tarjeta se muestra el mensaje de noResults
                if (encontrados === 0) {
                    const partes = configActual.noResults.split("[query]");
                    const htmlMensaje = `${partes[0]}<span class="query-resaltado">${inputBusqueda.value}</span>${partes[1] || ""}`;
                    mensajeVacio.innerHTML = htmlMensaje;
                    mensajeVacio.style.display = "block";//se muestra el mensaje
                
                } else {//ocultar el mensaje si no hay resultados
                    mensajeVacio.style.display = "none";
                }
            
            });

           
 }


    //5. BUSQUEDA AUTOMÁTICA DESDE LA URL 

    const queryUrl = urlParams.get("q");
        if (queryUrl && inputBusqueda) {
            //colocar el texto en el input
            inputBusqueda.value = queryUrl;
            //activar manualmente el evento input
            inputBusqueda.dispatchEvent(new Event("input")); 
        }


    //6. MENÚ DESPLEGABLE (HAMBURGUESA) EN MÓVILES

    const menuBarras = document.getElementById("menu-barras");
    const headerPrincipal = document.getElementById("header-principal");

    if (menuBarras && headerPrincipal) {
        // Al hacer clic en la hamburguesa, se altera la clase "mostrar-menu"
        // Esta clase en CSS es la que muestra/oculta la barra de búsqueda y el perfil
        menuBarras.addEventListener("click", function() {
            // Alterna la clase "mostrar-menu" en el header
            headerPrincipal.classList.toggle("mostrar-menu");
        })
    }


});

