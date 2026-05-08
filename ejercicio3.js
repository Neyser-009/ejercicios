class Reloj {
    mostrarHora() {
        let fecha = new Date();
        console.log(fecha.toLocaleTimeString());
    }
}

const miReloj = new Reloj();
miReloj.mostrarHora();