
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

