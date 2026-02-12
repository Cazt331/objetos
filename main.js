const libro = {
  titulo: "El Señor de los Anillos",
  autor: "J.R.R. Tolkien",
  año: 1954,
  estado: "disponible",
  capitulos: [],

  describirLibro: function () {
    console.log(
      `Libro titulado "${this.titulo}", escrito por ${this.autor} en el año ${this.año}, el estado es: ${this.estado}.`,
    );
  },

  agregarCapitulo: function (nombreCapitulo) {
    this.capitulos.push(nombreCapitulo);
    console.log(`Capítulo "${nombreCapitulo}" agregado.`);
  },

  eliminarCapitulo: function (nombreCapitulo) {
    const index = this.capitulos.indexOf(nombreCapitulo);
    if (index !== -1) {
      this.capitulos.splice(index, 1);
      console.log(`Capítulo "${nombreCapitulo}" eliminado.`);
    } else {
      console.log(`El capítulo "${nombreCapitulo}" no existe en la lista.`);
    }
  },
};

libro.describirLibro();
libro.agregarCapitulo("La Comunidad del Anillo");
libro.agregarCapitulo("Las Dos Torres");
libro.agregarCapitulo("El Retorno del Rey");
console.log("Capítulos actuales:", libro.capitulos);

libro.eliminarCapitulo("Las Dos Torres"); // Ya funciona correctamente
console.log("Capítulos después de eliminar:", libro.capitulos);
