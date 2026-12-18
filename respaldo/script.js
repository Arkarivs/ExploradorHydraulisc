console.log("Explorador Hydraulisc iniciado");
const formulario = document.getElementById("searchForm");
const campoUsuario = document.getElementById("userId");
const resultado = document.getElementById("resultado");
      formulario.addEventListener("submit", function(event) {

          event.preventDefault();
          const userId = campoUsuario.value;
          resultado.textContent = "Buscando usuario...";
          const url = `https://hydraulisc.net/api/${userId}`;
          fetch(url)
              .then(response => {
                  if (!response.ok) {
                      throw new Error("Usuario no encontrado");
                  }

                  return response.json();
              })
              .then(data => {
    resultado.textContent = "Usuario encontrado: " + data.user.username;
})
.catch(error => {
    resultado.textContent = "Error: " + error.message;
});
      });

