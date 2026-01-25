import { Command } from 'commander';

const program = new Command();

// // EJEMPLO DE LA DIAPOSITIVA
// // COMMANDER YA NOS DA LA FLAG -h O --help PARA VER COMANDOS
// // Y FLAGS DISPONIBLES EN EL PROGRAMA
// program
//     .option("-d", "Variable para debug", false)
//     .option("-p, --port <port>", "puerto de escucha", 8080)
//     .option("--mode <mode>", "modo de trabajo", "desarrollo")
//     .requiredOption("-u <user>", "usuario en uso del programa", "mensaje de error por falta de argumento")
//     .option("-l, --l [letters...]", "multiples cadenas de texto");
    
// // SIN EL PARSE NO ANDA COMMANDER    
//     program.parse();
// // CON ESTE METODO SE ACCEDE A LOS OBJETOS
//     console.log(program.opts());

// -----------------------------------------------------------------------------------------------
// EJEMPLO DE COMO FUNCIONA GIT COMMIT USANDO SUBCOMANDOS Y FLAGS

program
    .command("commit")
    .option("-a", "agrega los cambios al commit")
    .option("-m <mensaje>", "define el mensaje de cambios en el commit")
    .action(({a, m})=>{
        if(a) {console.log("agregados los cambios al commit")}
        if(m) {
            console.log({mensaje: m})
        }
    })
program.parse();