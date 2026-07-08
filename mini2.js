// Función dada — NO modificar
function obtenerNumero() {
  return new Promise(resolve => setTimeout(() => resolve(42), 500));
}

// Versión con .then()
obtenerNumero().then(n => console.log('Con then:', n));

// Versión con async/await
async function mostrarNumero() {
    const n = await obtenerNumero();
    console.log('Con await:', n);
}
mostrarNumero();