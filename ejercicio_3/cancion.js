var Cancion = /** @class */ (function () {
    function Cancion(titulo, genero) {
        this.titulo = titulo;
        this.genero = genero;
    }
    //setter y getter para autor
    Cancion.prototype.setAutor = function (autor) {
        this.autor = autor;
    };
    Cancion.prototype.getAutor = function () {
        return this.autor;
    };
    //metodo para mostrar datos de la cancion
    Cancion.prototype.mostrarDatos = function () {
        console.log("Titulo: ".concat(this.titulo));
        console.log("Genero: ".concat(this.genero));
        console.log("Autor: ".concat(this.autor));
    };
    return Cancion;
}());
//Ejemplo de uso
var cancion1 = new Cancion("Shape of You", "Pop");
cancion1.setAutor("Ed Sheeran");
cancion1.mostrarDatos();
console.log("Autor: ".concat(cancion1.getAutor())); //usando el getter para autor
