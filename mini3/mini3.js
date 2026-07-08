// Obtenemos el elemento donde mostraremos los resultados
const resultado = document.getElementById("resultado");

// Función para realizar peticiones de forma segura
async function fetchSeguro(url, opciones = {}) {

    // Creamos un controlador para poder cancelar la petición
    //con AbortController podemos cancelar el fetch si se demora demasiado
    const controller = new AbortController();

    // Si la petición tarda más de 5 segundos, se cancelará
    const timer = setTimeout(() => {
        controller.abort();
    }, 5000);

    try {
        // Realizamos la petición
        const response = await fetch(url, {
            ...opciones,
            signal: controller.signal
        });

        // Si la petición terminó antes de los 5 segundos,
        // cancelamos el temporizador
        clearTimeout(timer);

        // Verificamos si la respuesta fue exitosa
        if (!response.ok) {

            // Mensajes personalizados según el código de error
            const mensajes = {
                404: "Recurso no encontrado",
                500: "Error del servidor"
            };

            // Lanzamos un error con un mensaje amigable
            throw new Error(
                mensajes[response.status] || "Ocurrió un error inesperado."
            );

        }

        // Si todo salió bien, devolvemos los datos
        return await response.json();

    } catch (error) {

        // Si la petición fue cancelada por timeout
        if (error.name === "AbortError") {
            throw new Error("Tiempo de espera agotado");
        }

        //Si hubo un problema de red
        if (error instanceof TypeError){
            throw new Error("No fue posible conectarse con el servidor.");
        }

        // Si fue cualquier otro error, lo volvemos a lanzar
        throw error;

    }
}
// Función para probar fetchSeguro()
async function probarFetch() {

    try {

        // URL válida
        const datos = await fetchSeguro(
            "https://esta-api-no-existe12345.com/posts"
        );

        // Mostramos el resultado en la página
        resultado.innerHTML = `
            <h2>Petición exitosa</h2>
            <p><strong>Título:</strong> ${datos.title}</p>
        `;

    } catch (error) {
        
        // Mostramos el mensaje de error
        resultado.innerHTML = `<p>${error.message}</p>`;

    }
}

// Ejecutamos la prueba
probarFetch()
