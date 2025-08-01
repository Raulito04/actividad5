class CabezeraPagina {
    private titulo: string;
    private color: string;
    private fuente: string; 
    private alineacion: 'centrado' | 'izquierda' | 'derecha';

    //metodo para obtener datos de la pagina
    public obtenerDatos(titulo: string, color: string, fuente: string){
        this.titulo = titulo;
        this.color = color;
        this.fuente = fuente;
    }

    //metodo para la alineacion del texto
    public alinearTexto(alineacion: 'centrado' | 'izquierda' | 'derecha') {
        this.alineacion = alineacion;
    }

    //metodo para mostrar los datos de la pagina
    public mostrarDatos() {
        console.log(`Titulo: ${this.titulo}`);
        console.log(`Color: ${this.color}`);        
        console.log(`Fuente: ${this.fuente}`);
        console.log(`Alineación: ${this.alineacion}`);
    }

}

//uso la clase CabezeraPagina
const pagina = new CabezeraPagina();    
pagina.obtenerDatos('Raul Web', 'Azul', 'Arial');
pagina.alinearTexto('centrado');
pagina.mostrarDatos();