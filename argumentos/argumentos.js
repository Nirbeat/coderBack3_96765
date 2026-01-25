// //LECTURA DE ARGUMENTOS DE LINEA DE COMANDOS

// console.log(process.argv)

// //DISCRIMINAR SI EL COMANDO ES UNA FLAG

const argumentos = process.argv.slice(2);

for(let i =0; i<argumentos.length; i++){
    if(argumentos[i][0] == '-'){
        console.log("es una flag");
    }else{
        console.log("es un subcomando");
    }
}