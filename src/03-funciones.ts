function getNombre(miNombre:string = "Natalia"):string{

    return "Mi nombre es "+miNombre
;}

getNombre("paco");

let miFuncion = (parametro:string):number => {

    return parseInt(parametro);
}

miFuncion("11")