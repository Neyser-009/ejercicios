class Empleado {
    constructor(nombre, salario){
        this.nombre = nombre;
        this.salario = salario;
    }
}

class Gerente extends Empleado {
    constructor(nombre, salario, departamento){
        super(nombre, salario);
        this.departamento = departamento;
    }
}

const miGerente = new Gerente("Juan", 10000, "ventas");
console.log(miGerente);