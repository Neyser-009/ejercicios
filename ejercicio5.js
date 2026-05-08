class Usuario {
    #contraseña;
    constructor(username, pass){
        this.username = username;
        this.#contraseña = pass;
    }
    cambiarContraseña(nuevapass){
        if (nuevapass.length >= 8){
            this.#contraseña = nuevapass;
            console.log("Se cambio la contraseña correctamente");
        } else {
            console.log("Error: contraseña muy corta");
        }
    }
}

const miUsuario = new Usuario("Juan", 111);
console.log(miUsuario);
miUsuario.cambiarContraseña("111");
miUsuario.cambiarContraseña("1111111111");