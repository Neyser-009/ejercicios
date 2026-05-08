class Producto {
    #precio;
    constructor(nombre, precio){
        this.nombre = nombre;
        this.precio = precio;
    }
    set precio(valor){
        if (valor <= 0 ){
            console.log("Precio invalido");
        } else {
            this.#precio = valor;
        }
    }
}

const miProducto = new Producto("Camisa", -50);
console.log(miProducto);