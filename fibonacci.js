//1,1,2,3,5,8,13,21
//inicio
let numero1 = 0;
let numero2 = 1;

let numeroTemporal = 0;

nTermino= 10

listaFibonacci = []

for(let i =0; i < nTermino; i++){
    numeroTemporal = numero1 + numero2;
    numero1 = numero2;
    numero2 = numeroTemporal;
    
    listaFibonacci.push(numeroTemporal);
}
console.log(listaFibonacci);
//terina el for cuando i es igual a nTermino-1
//fin