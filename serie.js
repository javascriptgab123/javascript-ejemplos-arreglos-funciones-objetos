
//    0, 1, 2, 3,  4,  5,  6, 7,  8, 9, 10
 
let nTermino = 30

let serieValores = [];

for(let i = 1; i <nTermino; i++){
    if(!(i % 2 === 0)){
        serieValores.push(i - 1);
     }
     else{
        serieValores.push(i * 2);
     }
}

console.log(serieValores);
