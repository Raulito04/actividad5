var CabezeraPagina = /** @class */ (function () {
    function CabezeraPagina() {
    }
    //metodo para obtener datos de la pagina
    CabezeraPagina.prototype.obtenerDatos = function (titulo, color, fuente) {
        this.titulo = titulo;
        this.color = color;
        this.fuente = fuente;
    };
    //metodo para la alineacion del texto
    CabezeraPagina.prototype.alinearTexto = function (alineacion) {
        this.alineacion = alineacion;
    };
    //metodo para mostrar los datos de la pagina
    CabezeraPagina.prototype.mostrarDatos = function () {
        console.log("Titulo: ".concat(this.titulo));
        console.log("Color: ".concat(this.color));
        console.log("Fuente: ".concat(this.fuente));
        console.log("Alineaci\u00F3n: ".concat(this.alineacion));
    };
    return CabezeraPagina;
}());
//uso la clase CabezeraPagina
var pagina = new CabezeraPagina();
pagina.obtenerDatos('Raul Web', 'Azul', 'Arial');
pagina.alinearTexto('centrado');
pagina.mostrarDatos();
