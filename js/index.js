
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
    


    const logoLink = document.getElementById("logo");
    if (logoLink && configActual.site) {
        logoLink.innerHTML = `${configActual.site[0]}<span class="ucv"> ${configActual.site[1]} </span>${configActual.site[2]}`;
    }

    const tituloSemestre = document.getElementById("titulo-semestre");
    if (tituloSemestre && configActual.semester) {
        tituloSemestre.innerText = configActual.semester;
    }

    const botonBusqueda = document.getElementById("boton");
    if (botonBusqueda && configActual.search) {
        botonBusqueda.innerText = configActual.search;
    }

    const footerTexto = document.getElementById("footer-text");
    if (footerTexto && configActual.copyRight) {
        footerTexto.innerText = configActual.copyRight;
    }

    /*Listado de perfiles*/ 

 const contenedorTarjetas = document.getElementById("tabla-estudiantes");

 if (contenedorTarjetas && typeof profiles !== "undefined") {
    contenedorTarjetas.innerHTML = "";
     profiles.forEach(function(perfil) {
         
         const enlace = document.createElement("a");
         enlace.href = `profile.html?ci=${perfil.ci}`;
         enlace.classList.add("tarjeta-est");



         const picture = document.createElement("picture");

         const source = document.createElement("source");
         source.media = "(min-width: 769px)";
         source.srcset = `${perfil.ci}/${perfil.ci}Big${perfil.image_ext}`;

         const img = document.createElement("img");
         img.src = `${perfil.ci}/${perfil.ci}Small${perfil.image_ext}`;
         img.alt = perfil.name;

         picture.appendChild(source);
         picture.appendChild(img);


         
         const infoDiv = document.createElement("div");
         infoDiv.classList.add("info-tar");

         const nombreH3 = document.createElement("h3");
         nombreH3.innerText = perfil.name;

         const colorBar = document.createElement("div");
         colorBar.classList.add("color-bar");

         infoDiv.appendChild(nombreH3);
         infoDiv.appendChild(colorBar);

           
         enlace.appendChild(picture);
         enlace.appendChild(infoDiv);

         contenedorTarjetas.appendChild(enlace);
      });

}else{
    console.error("No se encontró el contenedor o la variable 'profiles' no está definida.");
}

});

