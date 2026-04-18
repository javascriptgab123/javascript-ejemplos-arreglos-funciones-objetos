let frutas = [
    {
        nombre:"Manzana",
        tipo:"Fruta",
        color:"Rojo",
        peso:150
    },
    {
        nombre: "Pera",
        tipo: "Fruta",
        color: "Verde",
        peso: 200
    },
    {
        nombre: "Fresa",
        tipo: "Fruta",
        color: "Rojo",
        peso: 10
    },
    {
        nombre:"Manzana",
        tipo:"Fruta",
        color:"Verde",
        peso:200
    }
]

let verduras = [
    {
        nombre:"Apio",
        tipo:"verdura",
        color:"verdes"
    },
    {
        nombre: "Brocoli",
        tipo: "verdura",
        color: "verde"
    },
]

let alimentos = [...frutas,
    {
        nombre:"Carne de res",
        tipo:"carne",
        color:"roja"
    },
    {
        nombre: "Carne de pollo",
        tipo: "carne",
        color: "blanca"
    },...verduras
]

console.log(frutas)
console.log(verduras)
console.log(alimentos)
alimentos.push({
        nombre: "Pescado",
        tipo: "carne",
        color: "blanca"
    })

console.log(frutas)
console.log(verduras)
console.log(alimentos)