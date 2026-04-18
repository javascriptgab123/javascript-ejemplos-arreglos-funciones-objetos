const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

let fibonacci = [0, 1];
let nTermino = 20;

for (let i = 2; i < nTermino; i++) {
    fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2];
}

async function menu() {
    let respuesta;
    do {
        console.log("Selecciona un valor del menú");
        console.log("1. Mostrar la serie de Fibonacci");
        console.log("2. Salir");
        respuesta = await new Promise((resolve) => rl.question("Ingrese su opción: ", resolve));
        if (respuesta === "1") {
            console.log(fibonacci);
        } else if (respuesta === "2") {
            console.log("Saliendo del programa...");
        }
    } while (respuesta !== "2");
    rl.close();
}

menu();
