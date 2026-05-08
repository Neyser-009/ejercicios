class Instrumento {
    constructor(tipo){
        this.tipo = tipo;
    }
}

class Guitarra extends Instrumento {
    constructor(marca){
        super("Cuerda");
        this.marca = marca;
    }

    tocar(){
        console.log("Sonando acorde de la guitarra");
    }
}

const miGuitarra = new Guitarra("Yamaha");
console.log("tipo de Intrumento: " +miGuitarra.tipo);
console.log("Marca de la Guitarra: " + miGuitarra.marca);
miGuitarra.tocar();