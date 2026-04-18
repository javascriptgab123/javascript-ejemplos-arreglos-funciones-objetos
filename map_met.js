const canastaProd = ["Leche", "Pan", "Huevos", "Queso"];

const conNumero = canastaProd.map((elemento, indice) => {
    return "En la posición " + (indice + 1) + " tengo:" + elemento;
});
console.log(canastaProd);
console.log(conNumero);
console.log(typeof conNumero);
