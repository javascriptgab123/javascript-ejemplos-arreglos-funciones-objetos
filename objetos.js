let calculadora = {
    marca:"Casio",
    modelo:"FX-100",
    resultadoPantalla:0,
    
    sumar: (a,b) => {
        resultadoPantalla = a+b;
        return resultadoPantalla
    },
    restar: (a,b) => {
        resultadoPantalla = a-b;
        return resultadoPantalla
    },
    multiplicar: (a,b) => {
        resultadoPantalla = a*b;
        return resultadoPantalla
    },
    dividir: (a,b) => {
        resultadoPantalla = a/b;
        return resultadoPantalla
    },
    verPantalla: () => {
        console.log(resultadoPantalla)
    }
}

const suma = calculadora.sumar(10,5)

calculadora.verPantalla()
const resta = calculadora.restar(calculadora.resultadoPantalla,6)
console.log(resta)
calculadora.verPantalla()
const multiplicacion = calculadora.multiplicar(calculadora.resultadoPantalla,2)
calculadora.verPantalla()
const division = calculadora.dividir(calculadora.resultadoPantalla,2)
calculadora.verPantalla()
