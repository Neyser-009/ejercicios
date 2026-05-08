class Ventilador {
    constructor(){
        this.encendido = false
    }

    encender(){
        this.encendido = true;
    }

    apagar(){
        this.encendido = false;
    }

}
const miVentilador = new Ventilador();
console.log(miVentilador);
miVentilador.encender();
console.log(miVentilador);