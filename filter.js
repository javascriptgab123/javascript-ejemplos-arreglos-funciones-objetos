const alimentos = [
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

let frutasFiltradas = alimentos.filter(alimento=> alimento.color == "Verde" );


console.log(frutasFiltradas)