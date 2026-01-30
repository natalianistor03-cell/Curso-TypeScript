// Programación Orientada a Objetos (POO)

// Molde

class Gato {

    private nombre: string;
    protected raza: string;
    public color: string;

    constructor(nombre = "Spike", raza, color){

        // Propiedades o atributos
        this.nombre = nombre;
        this.raza = raza;
        this.color = color;
    }

    // Metodos (acciones)

    maullar(){
        console.log(`${this.nombre} dice: ¡Miau, Miau!`);
    }

    saltar(){
        console.log(`${this.nombre} ha saltado`);
    }

    getRaza():string{
        return this.raza;
    }

    setRaza(raza:string){
        this.raza = raza;
    }

    set guardarColor(color){
        this.color = color;
    }

    get sacarColor(){
        return this.color;
    }

    static saludar(){
        alert("Hola gato");
    }
}

let miGato = new Gato("Garfield", "Abisino", "Naranja");

console.log(miGato.color);


miGato.setRaza("Persa");
console.log(miGato.getRaza());

miGato.maullar();
miGato.saltar();

miGato.guardarColor = "Negro";
console.log(miGato.sacarColor);

Gato.saludar();