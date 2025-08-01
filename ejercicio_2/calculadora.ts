class Calculadora {
    // metodo para sumar dos numeros
    public sumar(a: number, b: number): number {
        return a + b;
    }

    //metodo para restar dos numeros
    public restar(a: number, b: number): number {
        return a - b;
    }

    //metodo para multiplicar dos numeros
    public multiplicar(a: number, b: number): number {
        return a * b;
    }

    //metodo para dividir dos numeros
    public dividir(a: number, b: number): number {              
        if (b === 0) {
            throw new Error("No se puede dividir por cero");
        }
        return a / b;
    }

    //metodo para el exponente de un numero
    public exponente(base: number, exponente: number): number {
        return Math.pow(base, exponente);
    }

    //metodo para calcular el factorial de un numero
    public factorial(n: number): number {       
        if (n < 0) {
            throw new Error("El factorial no esta definido para numeros negativos");
        }
        if (n === 0 || n === 1) {
            return 1;
        }
        let resultado = 1;
        for (let i = 2; i <= n; i++) {  
            resultado *= i;
        }
        return resultado;
    }

}

// uso la clase Calculadora
const calculadora = new Calculadora();
console.log("La suma es: "+calculadora.sumar(5, 3));
console.log("La resta es: "+calculadora.restar(4, 1));      
console.log("La multiplicacion es: "+calculadora.multiplicar(5, 6));
console.log("La division es: "+calculadora.dividir(10, 2));
console.log("El exponente es: "+calculadora.exponente(3, 8));
console.log("El factorial es: "+calculadora.factorial(9));