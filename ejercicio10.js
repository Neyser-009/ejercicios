class Cajero {
    #saldo;
    constructor(saldo){
        this.#saldo = saldo;
    }

    depositar(monto){
        if (monto > 0) {
            this.#saldo += monto;       
        }
    }

    retirar(monto){
        if (monto > 0 && monto <= this.#saldo){
            this.#saldo -= monto;
        } else {
            console.log("El monto no debe ser mayor al saldo disponible");
        }
    }

    get verSaldo(){
        return this.#saldo;
    }
}

const miCajero = new Cajero(500);
miCajero.retirar(1000);
console.log(miCajero.verSaldo);
