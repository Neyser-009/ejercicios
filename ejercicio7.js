class Estudiante {
    #notas;
    constructor(){
        this.#notas = [];
    }

    agregarNota(nota){
        this.#notas.push(nota);
    }

    get promedio(){
        let suma = 0;
        for (let i = 0; i < this.#notas.length; i++){
            suma += this.#notas[i];
        }
        return suma / this.#notas.length;
    }
}

const miEstudiante = new Estudiante();
miEstudiante.agregarNota(10);
miEstudiante.agregarNota(9);
miEstudiante.agregarNota(8);
console.log(miEstudiante.promedio);