// Decoradores basico y decoradores con parametros

function DecoradorTurbo(target:any){
    console.log("El coche esta equipado con un turbo", target.name);
}

function DecoradoresConMensaje(mensaje:string){

    return function(target: any){
        console.log(`Mi ${target.name} te manda este mensaje: ${mensaje}`)
    }
}

function AgregarMetodo(target: any){
    target.prototype.acelerar = function(){
        console.log("Aceleramdo desde un metodo extra en un decorador")
    }
}

/*
interface Coche{
    acelerar: () => void;
} 
    */

@AgregarMetodo

class Coche{
    constructor(){
        console.log("El coche esta arancando");
    }
}

let miCoche:any = new Coche();
miCoche.acelerar();


