class Cancion {
    private titulo: string;
    private genero: string;
    private autor: string;

    constructor(titulo: string, genero: string) {
        this.titulo = titulo;
        this.genero = genero;
    }

    //setter y getter para autor
    setAutor(autor: string): void {
        this.autor = autor;
    }

    getAutor(): string {
        return this.autor;
    }

    //metodo para mostrar datos de la cancion
    mostrarDatos(): void {
        console.log(`Titulo: ${this.titulo}`);
        console.log(`Genero: ${this.genero}`);
        console.log(`Autor: ${this.autor}`);

    }
}

//Ejemplo de uso
const cancion1 = new Cancion("Shape of You", "Pop");
cancion1.setAutor("Ed Sheeran");
cancion1.mostrarDatos();
console.log(`Autor: ${cancion1.getAutor()}`); //ejemplo usando el metodo getter 