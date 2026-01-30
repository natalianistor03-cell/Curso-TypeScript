// Programación Orientada a Objetos (POO)
// Molde
var Gato = /** @class */ (function () {
    function Gato(nombre, raza, color) {
        if (nombre === void 0) { nombre = "Spike"; }
        // Propiedades o atributos
        this.nombre = nombre;
        this.raza = raza;
        this.color = color;
    }
    // Metodos (acciones)
    Gato.prototype.maullar = function () {
        console.log("".concat(this.nombre, " dice: \u00A1Miau, Miau!"));
    };
    Gato.prototype.saltar = function () {
        console.log("".concat(this.nombre, " ha saltado"));
    };
    Gato.prototype.getRaza = function () {
        return this.raza;
    };
    Gato.prototype.setRaza = function (raza) {
        this.raza = raza;
    };
    Object.defineProperty(Gato.prototype, "guardarColor", {
        set: function (color) {
            this.color = color;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Gato.prototype, "sacarColor", {
        get: function () {
            return this.color;
        },
        enumerable: false,
        configurable: true
    });
    Gato.saludar = function () {
        alert("Hola gato");
    };
    return Gato;
}());
var miGato = new Gato("Garfield", "Abisino", "Naranja");
console.log(miGato.color);
miGato.setRaza("Persa");
console.log(miGato.getRaza());
miGato.maullar();
miGato.saltar();
miGato.guardarColor = "Negro";
console.log(miGato.sacarColor);
Gato.saludar();
export {};
//# sourceMappingURL=04-poo.js.map