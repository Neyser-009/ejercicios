class Persona {
    constructor(nombre){
        this.nombre = nombre;
    }
}

class Empleado extends Persona {
    constructor(nombre, salario){
        super(nombre);
        this.salario = salario;
    }
}

class Secretaria extends Empleado {
    constructor(nombre, salario, idiomas){
        super(nombre, salario);
        this.idiomas = idiomas;
    }
}

const miSecretaria = new Secretaria("Maria", 10000, ["Ingles", "Español"]);
console.log(miSecretaria);