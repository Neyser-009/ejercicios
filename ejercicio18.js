class Producto {
    constructor(nombre, precio){
        this.nombre = nombre;
        this.precio = precio;
    }
}

class Perecedero extends Producto {
    constructor(nombre, precio, diasParaVencer){
        super(nombre, precio);
        this.diasParaVencer = diasParaVencer;
    }

    revisarEstado(){
        if (this.diasParaVencer <= 0){
            return "Producto caducado";
        } else {
            return "Aun es comestible";
        }
    }
}

const miPerecedero = new Perecedero("Queso", 100, 0);
const miPerecedero2 = new Perecedero("Leche", 50, 5);
console.log(miPerecedero);
console.log(miPerecedero2);
console.log(miPerecedero.revisarEstado());
console.log(miPerecedero2.revisarEstado());