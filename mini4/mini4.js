async function pedirJSON(url) {
    const respuesta = await fetch(url);
    
    if (!respuesta.ok){
        throw new Error ("No se pudieron obtener los datos");
    }
    return respuesta.json();
}

async function cargarDashboard(){
    try{
        //  FORMA SECUENCIAL
        let inicio = performance.now();

        const posts = await pedirJSON(
            "https://jsonplaceholder.typicode.com/posts?userId=1"
        );

        const todos = await pedirJSON(
            "https://jsonplaceholder.typicode.com/todos?userId=1"
        );

        const user = await pedirJSON(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        let fin = performance.now();

        const tiempoSecuencial = (fin - inicio).toFixed(2);

        console.log(
            "Tiempo secuencial:", tiempoSecuencial,
            "ms"
        );

        // FORMA PARALELA con Promise.all
        let inicioParalelo = performance.now();

        const [posts2, todos2, user2] = await Promise.all([

            pedirJSON(
                "https://jsonplaceholder.typicode.com/posts?userId=1"
            ),

            pedirJSON(
                "https://jsonplaceholder.typicode.com/todos?userId=1"
            ),

            pedirJSON(
                "https://jsonplaceholder.typicode.com/users/1"
            )

        ]);

        let finParalelo = performance.now();

        const tiempoParalelo = (finParalelo - inicioParalelo).toFixed(2);

        console.log(
            "Tiempo paralelo:", tiempoParalelo,
            "ms"
        );

        // Estadísticas
        const completados = todos2.filter(
            tarea => tarea.completed
        ).length;


        const pendientes = todos2.length - completados;

        // Mostrar dashboard
        const dashboard = document.getElementById("dashboard");

        dashboard.innerHTML = `
            <div class="card">
                <h2>Usuario</h2>
                <p>${user2.name}</p>
            </div>

            <div class="card">
                <h2>Posts</h2>
                <p>${posts2.length}</p>
            </div>

            <div class="card">
                <h2>Completados</h2>
                <p>${completados}</p>
            </div>

            <div class="card">
                <h2>Pendientes</h2>
                <p>${pendientes}</p>
            </div>

            <div class="card card--tiempo">
                <h2>Tiempo secuencial</h2>
                <p>${tiempoSecuencial} ms</p>
            </div>

            <div class="card card--tiempo">
                <h2>Tiempo paralelo</h2>
                <p>${tiempoParalelo} ms</p>
            </div>
        `;
    } catch (error) {
        console.error(error);

        const dashboard = document.getElementById("dashboard");
            dashboard.innerHTML = `
                <p class = "error">
                    Ocurrió un error al cargar el dashboard.
                </p>
                `;
    }
}
cargarDashboard();