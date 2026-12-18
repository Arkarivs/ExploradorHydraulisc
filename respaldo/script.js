
console.log("Explorador Hydraulisc iniciado");

const formulario = document.getElementById("searchForm");
const campoUsuario = document.getElementById("userId");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const userId = campoUsuario.value;

    resultado.textContent = "Buscando usuario...";

    const url = `https://hydraulisc.net/api/${userId}/posts/5`;

    fetch(url)
        .then(response => {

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
        })

        .then(data => {

            if (data === null) {
                resultado.textContent = "No hay publicaciones.";
                return;
            }

            resultado.textContent = "Usuario encontrado: " + data.user.username;

            const lista = document.createElement("div");

            const encabezado = document.createElement("h3");
            encabezado.textContent = "Últimas publicaciones";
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
            resultado.textContent = "Error: " + error.message;
        });

});

