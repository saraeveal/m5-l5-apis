// Función que obtiene un post según su ID
async function obtenerPost(id) {

    // Guardamos el tiempo antes de hacer la petición
    const inicio = Date.now();

    // Realizamos la petición a la API
    const respuesta = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

    // Verificamos si la respuesta fue correcta
    if (!respuesta.ok) {
        throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    // Convertimos la respuesta a objeto JavaScript
    const post = await respuesta.json();

    // Calculamos cuánto tardó la petición
    const tiempo = Date.now() - inicio;

    // Mostramos la información
    console.log("----------------------------");
    console.log("Post:", id);
    console.log("ID:", post.id);
    console.log("Título:", post.title);
    console.log("Contenido:", post.body);
    console.log("Usuario:", post.userId);
    console.log("Tiempo:", tiempo, "ms");

    // Devolvemos el post por si queremos usarlo después
    return post;
}
// Función principal
async function iniciar() {
    try {
        // Primero obtiene el post 1
        await obtenerPost(1);
        // Cuando termina, obtiene el 5
        await obtenerPost(5);
        // Finalmente obtiene el 10
        await obtenerPost(10);
    } catch (error) {
        console.error("Ocurrió un error:", error.message);
    }
}
iniciar();