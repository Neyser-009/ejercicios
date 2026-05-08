class Televisor {
    encender(){
        console.log("TV Encendido");
    }
}

class ControlRemoto {
    botonpower(televisorAControlar){
        televisorAControlar.encender();
    }
}

const tvSala = new Televisor();
const micontrol = new ControlRemoto();
micontrol.botonpower(tvSala);
