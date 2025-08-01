var Calculadora = /** @class */ (function () {
    function Calculadora() {
    }
    // metodo para sumar dos numeros
    Calculadora.prototype.sumar = function (a, b) {
        return a + b;
    };
    //metodo para restar dos numeros
    Calculadora.prototype.restar = function (a, b) {
        return a - b;
    };
    //metodo para multiplicar dos numeros
    Calculadora.prototype.multiplicar = function (a, b) {
        return a * b;
    };
    //metodo para dividir dos numeros
    Calculadora.prototype.dividir = function (a, b) {
        if (b === 0) {
            throw new Error("No se puede dividir por cero");
        }
        return a / b;
    };
    //metodo para el exponente de un numero
    Calculadora.prototype.exponente = function (base, exponente) {
        return Math.pow(base, exponente);
    };
    //metodo para calcular el factorial de un numero
    Calculadora.prototype.factorial = function (n) {
        if (n < 0) {
            throw new Error("El factorial no esta definido para numeros negativos");
        }
        if (n === 0 || n === 1) {
            return 1;
        }
        var resultado = 1;
        for (var i = 2; i <= n; i++) {
            resultado *= i;
        }
        return resultado;
    };
    return Calculadora;
}());
// uso la clase Calculadora
var calculadora = new Calculadora();
console.log("La suma es: " + calculadora.sumar(5, 3));
console.log("La resta es: " + calculadora.restar(4, 1));
console.log("La multiplicacion es: " + calculadora.multiplicar(5, 6));
console.log("La division es: " + calculadora.dividir(10, 2));
console.log("El exponente es: " + calculadora.exponente(3, 8));
console.log("El factorial es: " + calculadora.factorial(9));
