import path from "path";
// * Funcion basica de Path -> path.join()
// * Une varias rutas y normaliza los separadores automaticamente
const ruta = path.join("src", "utils", "archivo.txt");
console.log("Usando pathjoin:", ruta);

// * Funcion basica de Path -> path.resolve()
// * Devuelve la ruta absoluta combinando rutas.
// * Si no se pasa ruta absoluta, se calcula desde el directorio actual .Une varias rutas y normaliza los separadores automaticamente
// const rutaAbsoluta = path.resolve();
const rutaAbsoluta = path.resolve("src", "utils", "archivo.txt");
console.log("Usando ruta absoluta:", rutaAbsoluta);

// * Funcion basica de Path -> path.basename()
// * Devuelve solo el nombre del archivo con extensión.
const archivo = "src/utils/archivo.txt";
console.log("Usando basename:", path.basename(archivo));

// * Funcion basica de Path -> path.dirname()
// * Devuelve la carpeta que contiene el archivo.
console.log("Usando pathdirname:", path.dirname(archivo));

// * Funcion basica de Path -> path.extname()
// * Devuelve la extensión del archivo.
console.log("Usando pathextname:", path.extname(archivo));

//* Funcion avanzada de Path -> path.normalize()
//* Corrige rutas incorrectas como folder//archivo.txt o folder/../archivo.txt.
console.log("Usando pathnormalize: ", path.normalize("src//utils/../archivo.txt"));

//* Funcion avanzada de Path -> path.isAbsolute()
//* Verifica si la ruta es absoluta
console.log("Es absulta: ", path.isAbsolute("src/utils"));
console.log("Es absulta: ", path.isAbsolute("D:/proyecto"));

//* Funcion avanzada de Path -> path.relative(from, to)
//* Muestra como llegar de una ruta a otra
const from = "src";
const to = "src/utils/archivo.txt";
console.log("Usando path realtive: ", path.relative(from, to));

//* Funcion avanzada de Path -> path.parse()
//* Devuelve un objeto con la info de la ruta.

const info = path.parse("src/utils/archivo.txt");
console.log("Usando path parse: ", info);

//* Re
