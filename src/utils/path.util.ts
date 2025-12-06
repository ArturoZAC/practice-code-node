import path from "path";
// * Funcion basica de Path -> path.join()
// * Une varias rutas y normaliza los separadores automaticamente
const ruta = path.join("src", "utils", "archivo.txt");
console.log("Usando pathjoin:", ruta);

// * Funcion basica de Path -> path.resolve()
// * Devuelve la ruta absoluta combinando rutas.
// * Si no se pasa ruta absoluta, se calcula desde el directorio actual .Une varias rutas y normaliza los separadores automaticamente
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
