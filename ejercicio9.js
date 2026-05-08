class Producto {
    constructor(nombre, precio){
        this.nombre = nombre;
        this.precio = precio;
    }
}

class Carrito {
    constructor(){
        this.articulos = [];
    }

    agregar(producto){
        this.articulos.push(producto);
    }

    verTotal(){
        let total = 0;
        for (let i=0; i < this.articulos.length; i++){
            total += this.articulos[i].precio;
            
        }
        return total;
    }
}

const miProducto = new Producto("Manzana", 50);
const miProducto2 = new Producto("yogurt", 80);
const miCarrito = new Carrito();
miCarrito.agregar(miProducto);
miCarrito.agregar(miProducto2);
console.log(miCarrito);
console.log(miCarrito.verTotal());