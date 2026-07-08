// URL del post que queremos obtener
const url = "https://jsonplaceholder.typicode.com/posts/1";

// Realizamos la petición
fetch(url)
    // Cuando llegue la respuesta...
    .then(response => {
        // Verificamos que la respuesta sea correcta
        if (!response.ok) {
            throw new Error("Error HTTP: " + response.status);
        }

        // Convertimos la respuesta a JSON
        return response.json();
    })

    // Aquí ya tenemos el objeto JavaScript
    .then(post => {

        console.log("ID:", post.id);
        console.log("Título:", post.title);
        console.log("Contenido:", post.body);
        console.log("Usuario:", post.userId);

    })

    // Si ocurre un error
    .catch(error => {

        console.error(error);

    });

async function obtenerPost(id) {

    // Guardamos el momento en que comienza la petición
    const inicio = Date.now();

    // Realizamos el fetch
    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
    );

    // Revisamos si hubo error
    if (!response.ok) {
        throw new Error("HTTP " + response.status);
    }

    // Convertimos la respuesta a objeto
    const post = await response.json();

    // Calculamos cuánto demoró
    const tiempo = Date.now() - inicio;

    console.log("--------------------");
    console.log("Post:", id);
    console.log("Tiempo:", tiempo, "ms");
    console.log("ID:", post.id);
    console.log("Título:", post.title);
    console.log("Contenido:", post.body);
    console.log("Usuario:", post.userId);
}

async function iniciar() {

    await obtenerPost(5);
    await obtenerPost(10);

}
iniciar();