class Libro {
    constructor(titulo, autor, anio){
        this.titulo = titulo;
        this.autor = autor;
        this.anio = anio;

            if (anio = !anio){
        this.anio = "Año desconocido";
            }
    }
}

const miLibro = new Libro ("Cien Hojas", "Ana Juares", 2012 );
console.log(miLibro);
