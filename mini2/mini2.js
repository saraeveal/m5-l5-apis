// Obtenemos los elementos del HTML que vamos a utilizar
const inputBuscar = document.getElementById("buscar");
const mensajeCarga = document.getElementById("cargando");
const lista = document.getElementById("lista");

// Array donde guardaremos la información de cada empleado
const empleados = [];

// Función que obtiene los usuarios desde la API
async function cargarUsuarios() {
    try {
        // Realizamos la petición a la API
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        // Verificamos que la respuesta sea correcta para evitar intentar leer datos si la petición falla
        if (!response.ok) {
            throw new Error("Error HTTP: " + response.status);
        }

        // Convertimos la respuesta a un arreglo de objetos
        const usuarios = await response.json();

        // Recorremos el arreglo de usuarios
        usuarios.forEach(usuario => {

            // Creamos un div para cada empleado
            const div = document.createElement("div");

            // Agregamos una clase para poder darle estilos después
            div.className = "empleado";

            // Agregamos la información del usuario
            div.innerHTML = `
                <h3>${usuario.name}</h3>
                <p><strong>Email:</strong> ${usuario.email}</p>
                <p><strong>Teléfono:</strong> ${usuario.phone}</p>
                <p><strong>Ciudad:</strong> ${usuario.address.city}</p>
            `;

            // Agregamos el div al contenedor
            lista.appendChild(div);

            // Guardamos la información para el filtro
            empleados.push({
                elemento: div,
                nombre: usuario.name,
                email: usuario.email
            });

            // Ocultamos el mensaje de carga cuando todos los usuarios ya fueron mostrados
            mensajeCarga.style.display = "none";

        });

    } catch (error) {

        console.error(error);

    }

}

// Ejecutamos la función
cargarUsuarios();

// Escuchamos lo que el usuario escribe en el buscador
inputBuscar.addEventListener("input", () => {

    // Convertimos el texto a minúsculas para que la búsqueda no distinga mayúsculas
    const texto = inputBuscar.value.toLowerCase();

    // Recorremos todos los empleados
    empleados.forEach(empleado => {

        // Verificamos si el nombre o el email contienen el texto buscado
        const coincide =
            empleado.nombre.toLowerCase().includes(texto) ||
            empleado.email.toLowerCase().includes(texto);

        // Mostramos u ocultamos la tarjeta
        empleado.elemento.style.display = coincide ? "" : "none";

    });

});