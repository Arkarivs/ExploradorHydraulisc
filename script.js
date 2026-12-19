
console.log("Explorador Hydraulisc iniciado");

const formulario = document.getElementById("searchForm");
const campoUsuario = document.getElementById("userId");
const resultado = document.getElementById("resultado");
function comprobarRespuesta(response) {
                                          if (response.status === 204) {
        return null;
    }

    if (!response.ok) {
        if (response.status === 400) {
            throw new Error("El identificador no es válido.");
        }

        if (response.status === 404) {
            throw new Error("No se ha encontrado ese usuario.");
        }

        if (response.status === 500) {
            throw new Error("Hydraulisc tiene un problema en su servidor.");
        }

        throw new Error("Error inesperado: " + response.status);
    }

    return response.json();
}
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const userId = campoUsuario.value.trim();

    if (userId === "") {
        resultado.textContent = "Introduce un identificador de usuario.";
        campoUsuario.focus();
        return;
    }

    const indicador = document.createElement("div");
    indicador.classList.add("indicador-carga");

    const logo = document.createElement("img");
    logo.src = "logo-hydraulisc.png";
    logo.alt = "Hydraulisc";
    logo.classList.add("logo-carga");

    const mensaje = document.createElement("p");
    mensaje.textContent = "Buscando usuario...";

    indicador.appendChild(mensaje);
    indicador.appendChild(logo);

    resultado.replaceChildren(indicador);
    const esperaMinima = new Promise(resolve => setTimeout(resolve, 1000));
    const url = `https://hydraulisc.net/api/${userId}/posts/5`;
    const urlPerfil = `https://hydraulisc.net/api/${userId}`;

    Promise.all([
    fetch(url).then(comprobarRespuesta),
    fetch(urlPerfil).then(comprobarRespuesta),
    esperaMinima
    ])
    .then(([data, perfil]) => {

    if (data === null) {
    data = { posts: [] };
    }

const usuario = perfil.user;

resultado.textContent = "";

const tarjetaPerfil = document.createElement("div");
tarjetaPerfil.classList.add("perfil-usuario");

// PORTADA DEL PERFIL

if (usuario.banner) {
    const portada = document.createElement("img");
    portada.addEventListener("error", function() {
        portada.remove();
    });

    portada.src = `https://hydraulisc.net${usuario.banner}`;
    portada.classList.add("portada-usuario");
    portada.alt = "Portada de " + usuario.username;

    tarjetaPerfil.appendChild(portada);
}

// CONTENIDO DEL PERFIL

const contenidoPerfil = document.createElement("div");
contenidoPerfil.classList.add("contenido-perfil");

const avatar = document.createElement("img");
avatar.addEventListener("error", function() {
    avatar.remove();
});

avatar.src = `https://hydraulisc.net${usuario.pfp}`;
avatar.classList.add("avatar-usuario");
avatar.alt = "Avatar de " + usuario.username;

const datosPerfil = document.createElement("div");
datosPerfil.classList.add("datos-perfil");

const nombre = document.createElement("h2");
nombre.classList.add("nombre-usuario");
nombre.textContent = usuario.username;

const identificador = document.createElement("p");
identificador.classList.add("identificador-usuario");
identificador.textContent = "#" + usuario.discriminator + " · ID: " + usuario.id;

const biografia = document.createElement("p");
biografia.classList.add("biografia-usuario");
biografia.textContent = usuario.biography || "Este usuario no tiene biografía.";

datosPerfil.appendChild(nombre);
datosPerfil.appendChild(identificador);
datosPerfil.appendChild(biografia);

contenidoPerfil.appendChild(avatar);
contenidoPerfil.appendChild(datosPerfil);

tarjetaPerfil.appendChild(contenidoPerfil);
resultado.appendChild(tarjetaPerfil);

            const lista = document.createElement("div");
            lista.classList.add("galeria-publicaciones");

            const encabezado = document.createElement("h3");
            encabezado.textContent = data.posts.length === 0
                ? "Este usuario todavía no tiene publicaciones."
                : "Últimas publicaciones";
            lista.appendChild(encabezado);

            data.posts.forEach(post => {

                const tarjeta = document.createElement("div");
                tarjeta.classList.add("publicacion");  

                const titulo = document.createElement("h4");
                titulo.textContent = post.title || "Publicación sin título";
                tarjeta.appendChild(titulo);

                const fecha = document.createElement("p");
                fecha.textContent = "Fecha: " + new Date(post.created_at).toLocaleString("es-ES");
                tarjeta.appendChild(fecha);
                
                const contenedorEnlace = document.createElement("a");
                contenedorEnlace.href = `https://hydraulisc.net/${post.url}`;
                contenedorEnlace.target = "_blank";
                contenedorEnlace.rel = "noopener noreferrer";
                const enlace = document.createElement("img");
                enlace.addEventListener("error", function() {
                     const aviso = document.createElement("p");
                     aviso.textContent = "Imagen no disponible.";
                     enlace.replaceWith(aviso);
                });

                enlace.src = `https://hydraulisc.net/${post.url}`; //new URL(post.url, "https://hydraulisc.net");
                enlace.classList.add("imagen-publicacion");
                enlace.alt = "Imagen de la publicación";
                tarjeta.appendChild(enlace);

                contenedorEnlace.textContent = "Descargar archivo original";
                contenedorEnlace.classList.add("enlace-original");
                tarjeta.appendChild(contenedorEnlace);
                lista.appendChild(tarjeta);
            });

            resultado.appendChild(lista);
        })

        .catch(error => {

            if (error instanceof TypeError) {
                resultado.textContent = "No se pudo conectar con Hydraulisc. Comprueba tu conexión e inténtalo de nuevo.";
                return;
            }

            resultado.textContent = "Error: " + error.message;
        });

});

