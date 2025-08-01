abstract class Persona {
    nombre: string;
    apellido: string;
    direccion: string;
    telefono: string;
    edad: number;

    constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.direccion = direccion;
        this.telefono = telefono;
        this.edad = edad;
    }

    verificarEdad(): void {
        if (this.edad < 18) {
            console.log(`${this.nombre}  es menor de edad.`);
        } else {
            console.log(`${this.nombre}  es mayor de edad.`);
        }
    }


    abstract mostrarDatos(): void;

}

class Empleado extends Persona {
    private sueldo: number;

    constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number, sueldo: number) {
        super(nombre, apellido, direccion, telefono, edad);
        this.sueldo = sueldo;
    }


    cargarSueldo(sueldo: number): void {
        this.sueldo = sueldo;
    }

    imprimirSueldo(): void {
        console.log(`El sueldo de ${this.nombre} es: ${this.sueldo}`);  
    }

    mostrarDatos(): void {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Apellido: ${this.apellido}`);
        console.log(`Direccion: ${this.direccion}`);
        console.log(`Telefono: ${this.telefono}`);
        console.log(`Edad: ${this.edad}`);
        console.log(`Sueldo: ${this.sueldo}`);
    }
}

const empleado1 = new Empleado("Raul", "Elias", "Calle 123", "123456789", 25, 5000);
empleado1.cargarSueldo(6000);
empleado1.mostrarDatos();
empleado1.verificarEdad();
empleado1.imprimirSueldo();