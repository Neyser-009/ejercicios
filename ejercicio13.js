class Figura {
    constructor(color){
        this.color = color;
    }
}

class Circulo extends Figura {
    constructor(color, radio){
        super(color);
        this.radio = radio;
    }

    calcularArea(){
        return Math.PI * (this.radio * this.radio);
    }
}

const miCirculo = new Circulo("Rojo", 5);
console.log(miCirculo);
console.log("Area del circulo: " + miCirculo.calcularArea());