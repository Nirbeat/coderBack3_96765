// DATOS CORRECTOS
// user = "user"
// password = "password"

//DESARROLLAR LA FUNCIÓN SEGÚN LO PEDIDO, PERO LUEGO DE DEFINIR LOS TEST
function login(user, password) {

    if (!password) {
        console.log("No se ha proporcionado un password");
        return -1;
    }
    if (!user) {
        console.log("No se ha proporcionado un usuario");
        return -2;
    }
    if (password !== "password") {
        console.log("La contraseña es incorrecta");
        return 1;
    }
    if (user !== "user") {
        console.log("Credenciales inválidas");
        return 2;
    }
    if(user == "user" && password == "password"){
        console.log("Logueado exitosamente");
        return 0;
    }
}

// DEFINIR VARIABLES DE TESTS A PASAR Y PASADOS
const testTotales = 5;
let testPasados = 0;

// EVALUAR TODOS LOS CASOS:
// Si se pasa un password vacío, la función debe consologuear 
// (“No se ha proporcionado un password”) y retornar codigo -1
const test1 = login("user", "");

if (test1 === -1) {
    testPasados += 1;
    console.log("test 1 pasado");
} else {
    console.warn("test 1 no pasado");
}
// Si se pasa un usuario vacío, la función debe consologuear 
// (“No se ha proporcionado un usuario”) y retornar codigo -2
const test2 = login("", "password");

if (test2 === -2) {
    testPasados += 1;
    console.log("test 2 pasado");
} else {
    console.warn("test 2 no pasado");
}
// Si se pasa un password incorrecto, consologuear (“Contraseña incorrecta”) y 
// retornar codigo 1
const test3 = login("user", "kdhifalkfj");

if (test3 === 1) {
    testPasados += 1;
    console.log("test 3 pasado");
} else {
    console.warn("test 3 no pasado");
}
// Si se pasa un usuario incorrecto, consologuear (“Credenciales incorrectas”) y 
// retornar codigo 2
const test4 = login("asdasdasd", "password");

if (test4 === 2) {
    testPasados += 1;
    console.log("test 4 pasado");
} else {
    console.warn("test 4 no pasado");
}
// Si el usuario y contraseña coinciden, consologuear (“logueado”) y 
// retornar codigo 0
const test5 = login("user", "password");

if (test5 === 0) {
    testPasados += 1;
    console.log("test 5 pasado");
} else {
    console.warn("test 5 no pasado");
}

// NOTIFICAR CUANTOS TEST HAN PASADO
if (testPasados === testTotales) {
    console.log("se han pasado todos los test :)");
} else {
    console.error(`se han pasado ${testPasados} de ${testTotales}`);
}
