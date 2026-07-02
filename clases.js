class Persona{
    constructor(nombre, edad){
        this.nombre = nombre;
        this.edad = edad;
        this.id = this.#generarID();   
    }
    saludar(){
        return `Hola, soy ${this.nombre}`
    }
    #generarID(){
        return Math.floor(Math.random()*1000)
    }
}
class Estudiante extends Persona{
    constructor(){
        super();
        this.carrera='';
    }
    estudiar(){
        return `${this.nombre} esta estudiando  ${this.carrera}`
    }
    #calcularPromedio(){
        return 6.9;
    }
    verpromedio(){
        return `Promedio: ${this.#calcularPromedio()}`;
    }
}

let estudiante = new Estudiante();
estudiante.nombre = `Dario Cortez`;
estudiante.carrera = `ISW`;

console.log(estudiante.saludar());
console.log(estudiante.estudiar());
console.log(estudiante.verpromedio());