class Vehiculo {
    constructor(marca, modelo){
        this.marca = marca;
        this.modelo = modelo;
    }

    encender(){}
}

class Auto extends Vehiculo {
    encender(){
        console.log("Girando la llave del auto");
    }
}

class Moto extends Vehiculo {
    encender(){
        console.log("Pateando la palanca de arranque de la moto");
    }
}

const misVehiculos = [new Auto("Toyota", "Corolla"), new Moto("Yamaha", "R6")];

for (let i = 0; i < misVehiculos.length; i++){
    misVehiculos[i].encender();
}

console.log(misVehiculos);