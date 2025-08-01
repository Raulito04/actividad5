var Cuenta = /** @class */ (function () {
    function Cuenta(nombre, cantidad, tipoCuenta, numeroCuenta) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.tipoCuenta = tipoCuenta;
        this.numeroCuenta = numeroCuenta;
    }
    Cuenta.prototype.depositar = function (cantidadDepo) {
        if (cantidadDepo > 5) {
            this.cantidad += cantidadDepo;
            console.log("Se ha depositado correctamente! Depositado: $".concat(cantidadDepo, " Nuevo saldo: ").concat(this.cantidad));
        }
        else {
            console.log("Cantidad a depositar debe ser mayor que a cinco");
        }
    };
    Cuenta.prototype.retirar = function (valor) {
        if (valor < 5) {
            console.log("Cantidad a retirar debe ser mayor que cinco");
        }
        else if (valor > this.cantidad) {
            console.log("No se puede retirar más de lo que hay en la cuenta");
        }
        else {
            this.cantidad -= valor;
            console.log("Se ha retirado correctamente! Retirado: $".concat(valor, ". Nuevo saldo: ").concat(this.cantidad));
        }
    };
    Cuenta.prototype.mostrarInformacion = function () {
        console.log("Nombre: ".concat(this.nombre, ", Cantidad: $").concat(this.cantidad, ", Tipo de Cuenta: ").concat(this.tipoCuenta, ", N\u00FAmero de Cuenta: ").concat(this.numeroCuenta));
    };
    return Cuenta;
}());
var cuenta1 = new Cuenta("Juan Perez", 1000, "Ahorros", "123456789");
cuenta1.mostrarInformacion();
cuenta1.depositar(10);
cuenta1.retirar(50);
