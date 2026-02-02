//DICCIONARIO DE OBJETOS DE ERRORES DE LOGIN (CON OBJETOS)
const ErrorDictionary = {
    EMPTY_PASSWORD: {
        code: -1,
        message: "No se pudo loguear",
        cause: "Se esperaba una cadena como password, se recibio una cadena vacía",
        name: "EmptyPasswordError"
    },
    EMPTY_USER: {
        code: -2,
        message: "No se pudo loguear",
        cause: "Se esperaba una cadena como user, se recibio una cadena vacía",
        name: "EmptyUserError"
    },
    WRONG_PASSWORD: {
        code: 1,
        message: "No se pudo loguear",
        cause: "Se recibió una contraseña incorrecta",
        name: "WrongPasswordError"
    },
    WRONG_USER: {
        code: 2,
        message: "No se pudo loguear",
        cause: "Se recibió una usuario incorrecta",
        name: "WrongUserError"
    }
}
//CLASE DE ERRORES PERSONALIZADOS (CON HERENCIA)
//LA VENTAJA DE HACERLO ASI ES QUE PUEDEN PASARSE OBJETOS CON LA CANTIDAD DE
// PROPIEDADES QUE NECESITEN (CODIGOS DE RESPUESTA, POR EJEMPLO)

class CustomError extends Error {
    constructor({ code, message, name, cause }) {
        super(message, { cause });
        this.name = name;
        this.code = code;
    }
}

//TRAER FUNCION DE LOGIN Y EJECUTAR LOS ERRORES PERSONALIZADOS
export function login(user, password) {

    if (!password) {
        throw new CustomError(ErrorDictionary.EMPTY_PASSWORD);
    }
    if (!user) {
        throw new CustomError(ErrorDictionary.EMPTY_USER);

    }
    if (password !== "password") {
        throw new CustomError(ErrorDictionary.WRONG_PASSWORD);

    }
    if (user !== "user") {
        throw new CustomError(ErrorDictionary.WRONG_USER);

    }
    if (user == "user" && password == "password") {
        console.log("Logueado exitosamente");
        return 0;
    }
}

// MIDDLEWARE PARA MANEJAR ERRORES
export function handleError(err, req, res, next){
    switch(err.code){
        case 1:
            console.log("aca podria ir la logica para notificar intentos de inicio de sesion con contraseña equivocada")
    }
}
