import fs from "fs";
import path from "path";

// console.log(__filename);
const filePath = path.join(__dirname, "archivo.txt");
console.log(filePath);
const folderPath = path.join(__dirname, "carpeta");
console.log(folderPath);

fs.writeFile(filePath, "Hola desde fs con callbacks", (error) => {
  if (error) throw error;

  console.log("Archivo Creado!");

  fs.readFile(filePath, "utf-8", (error, data) => {
    if (error) throw error;
    console.log("Contenido: ", data);
  });

  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
  }

  fs.readdir(folderPath, (error, files) => {
    if (error) throw error;

    console.log("Archivos en carpeta: ", files);

    fs.unlink(filePath, (error) => {
      if (error) throw error;

      console.log("Archivo eliminado");
    });
  });
});
