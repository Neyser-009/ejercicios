class Cuenta{
    constructor(titular, saldo, edad){
        this.titular = titular;
        this.saldo = saldo;
        this.edad = edad;
    }
}

class CuentaJoven extends Cuenta{
    esTitularValido(){
        if (this.edad >= 18 && this.edad < 25){
            return true;
        } else {
            return false;
        }
    }
}

const miCuentaJoven = new CuentaJoven("Juan", 500, 20);
console.log(miCuentaJoven);
console.log("¿Es un titular valido? " + miCuentaJoven.esTitularValido());