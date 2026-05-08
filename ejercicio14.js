class Electronico {
    constructor(marca, modelo){
        this.marca = marca;
        this.modelo = modelo;
    }
}

class Smartphone extends Electronico {
    constructor(marca, modelo, sistemaOperativo){
        super(marca, modelo);
        this.sistemaOperativo = sistemaOperativo;
    }

    llamar(numero){
        console.log("Llamando al numero: " + numero, "desde un " + this.marca );
    }
}

const miSmartphone = new Smartphone("Samsung", "Galaxy S21", "Android");
console.log(miSmartphone);
miSmartphone.llamar("82152808");