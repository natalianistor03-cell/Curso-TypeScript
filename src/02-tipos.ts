// Definir variables. Solo se usa LET y CONST

let nombreCompleto = "Natalia Nistor";

nombreCompleto = "Paquito Navarro"

// nombreCompleto = "14";

// nombreCompleto = true;

console.log(nombreCompleto);
console.log(typeof nombreCompleto);

const nacionalidad = "Española";

// nacionalidad = "Australiana";



// String

let pais:string = "España";



// Number

let habitantes:number = parseInt("16000000");



// Boolean

let verdadero :boolean = false;



// Any

let locura:any = 11;

locura = "MASTER EN REACT";

console.log(locura);



// Arrays

let lenguajes: string[] = ["JS", "PHP", "PYTHON", "C"];

let decadas: Array<number|boolean> = [90, 80, 70, true];



// Tipos especiales

let sinDefinir: undefined = undefined;

let nula: null = null;



// Tipo personalizado

type alfanumerico = string | number;

let nombreYedad: alfanumerico = 19;