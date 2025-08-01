class Cuenta {
    nombre: string;
    cantidad: number;
    tipoCuenta: string;
    numeroCuenta: string;

    constructor(nombre: string, cantidad: number, tipoCuenta: string, numeroCuenta: string) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.tipoCuenta = tipoCuenta;
        this.numeroCuenta = numeroCuenta;
    }

    depositar(cantidadDepo: number): void {
        if (cantidadDepo > 5) {
            this.cantidad += cantidadDepo;
            console.log(`Se ha depositado correctamente! Depositado: $${cantidadDepo} Nuevo saldo: ${this.cantidad}`);
        } else {
            console.log("Cantidad a depositar debe ser mayor que a cinco");
        }
    }

    retirar(valor: number): void {
        if (valor < 5) {
            console.log("Cantidad a retirar debe ser mayor que cinco");
        } else if (valor > this.cantidad) {
            console.log("No se puede retirar más de lo que hay en la cuenta");
        } else {
            this.cantidad -= valor;
            console.log(`Se ha retirado correctamente! Retirado: $${valor}. Nuevo saldo: ${this.cantidad}`);
        }
    }

    mostrarInformacion(): void {
        console.log(`Nombre: ${this.nombre}, Cantidad: $${this.cantidad}, Tipo de Cuenta: ${this.tipoCuenta}, Número de Cuenta: ${this.numeroCuenta}`);
    }

}

const cuenta1 = new Cuenta("Juan Perez", 1000, "Ahorros", "123456789");
cuenta1.mostrarInformacion();
cuenta1.depositar(10);
cuenta1.retirar(50);    