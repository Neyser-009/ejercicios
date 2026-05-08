class Vehiculo {
    moverse(){
        console.log("El vehiculo se mueve");
    }
}

class Avion extends Vehiculo {
    moverse(){
        console.log("El avion vuela por los aires");
    }

    despegar(){
        console.log("Ajustando cinturones, despegue...");
    }
}

const miAvion = new Avion();
miAvion.moverse();
miAvion.despegar();