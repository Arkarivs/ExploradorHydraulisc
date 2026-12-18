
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
                throw new Error("Usuario no encontrado");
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

                const titulo = document.createElement("h4");
                titulo.textContent = post.title || "Publicación sin título";
                tarjeta.appendChild(titulo);

                const fecha = document.createElement("p");
                fecha.textContent = "Fecha: " + new Date(post.created_at).toLocaleString("es-ES");
                tarjeta.appendChild(fecha);

                const enlace = document.createElement("img");
                enlace.src = `https://hydraulisc.net/${post.url}`; //new URL(post.url, "https://hydraulisc.net");
		tarjeta.appendChild(enlace);

                lista.appendChild(tarjeta);
            });

            resultado.appendChild(lista);
        })

        .catch(error => {
            resultado.textContent = "Error: " + error.message;
        });

});
