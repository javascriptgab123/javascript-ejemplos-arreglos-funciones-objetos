function suma(a,b){
    return parseInt(a) + parseInt(b);
}

function resta(a,b){
    return a - b;
}

function multiplicacion(a,b){
    return a * b;
}

function obtenerNterminosFibonacci(n){
    let fibonacci = [0, 1];
    for (let i = 2; i < n; i++) {
        fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2];
    }
    return fibonacci;
}

function saludo(){
    console.log("Hola, texto dentro de la función");
}

fun

let numero1 = "10";
let numero2 = 2;

let sumaOperacion = suma(numero1, numero2);
let restaOperacion = resta(numero1, numero2);
let multiplicacionOperacion = multiplicacion(numero1, numero2);
let arregloSerieFibonacci = obtenerNterminosFibonacci(10);

console.log(sumaOperacion);
console.log(restaOperacion);
console.log(multiplicacionOperacion);
console.log(arregloSerieFibonacci);

saludo();
saludo();
saludo();
saludo();
