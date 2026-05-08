class Animal {
    hacerSonido(){
        console.log("Sonido generico");
    }
}

class Perro extends Animal {
    hacerSonido(){
        console.log("Guau Guau");
    }
}

const miPerro = new Perro();
miPerro.hacerSonido();