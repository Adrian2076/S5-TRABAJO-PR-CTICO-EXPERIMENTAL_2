/* 1. Registrar libros en un arreglo
Crear un arreglo con 5 libros, cada uno con título, autor y año.*/
//Declaramos cada uno de los 5 arreglos en una variable llamada libros
debugger
let libros = [

    { titulo: "Don Quijote de la Mancha", autor: "Miguel de Cervantes", año: 1605 },
    { titulo: "La Odisea", autor: "Homero", año: -800 },
    { titulo: "Orgullo y prejuicio", autor: "Jane Austen", año: 1813 },
    { titulo: "1984", autor: "George Orwell", año: 1949 },
    { titulo: "El principito", autor: "Antoine de Saint-Exupéry", año: 1943 }

];
// se recorre el arreglo 
for (let i = 0; i < libros.length; i++ ){
    console.log(`${i+1}. titulo: ${libros[i].titulo}, autor: ${libros[i].autor}, año: ${libros[i].año}`);
}


/*2. Buscar un libro por título
Pedir al usuario un título y verificar si existe en el arreglo de libros.*/
let tituloBuscado= prompt("Ingrese el título del libro a buscar:");
BuscarLibro(libros, tituloBuscado);  // Argumento, Llama la función
/*          posicion1   posicion2
                  |           |
                posicion1  posicion2                                */
function BuscarLibro(libros, titulo){ //Paramentro
    let libro={}, cc=0;
    for( let i = 0; i < libros.length; i++){
        libro = libros[i];
        if (libro.titulo === titulo){
            cc++;
        }
    }
    // Verificación fuera del bucle, porque si le verifica adentro de imprimira 5 veces y puede presentar error
    if (cc > 0){
        console.log(`El libro con el titulo: ${titulo}, si existe en el arreglo de libros`);
    } else{
        console.log(`El libro con el titulo: ${titulo}, no existe en el arreglo de libros`);
    }
}


/*3. Contar libros publicados después del año 2000
Recorrer el arreglo y mostrar cuántos cumplen esa condición */
ContarLibro(libros);
function ContarLibro(libros){
    let ce=0;
    for( let i = 0; i < libros.length; i++){
        if (libros[i].año > 2000){
            ce++
        }
    }
    if (ce > 0){
        console.log(`hay ${ce} libro(s) publicado(s) despues del año 2000`);
    } else{
        console.log(`no existe libro que haya sido publicado despues del año 2000`);
    }
}


/* 4. Concatenar todos los títulos en una sola cadena
Mostrar en un texto: “Cien años de soledad – Don Quijote – El Principito …” */
ConcatenarTitulos(libros);
function ConcatenarTitulos(libros){
    let cadena = "";// Cadena vacía para ir agregando
    
    for(let i = 0; i < libros.length; i++){
        cadena += libros[i].titulo;  // Forma corta de concatenar

        // Agregar separador (coma) excepto en el último
        if(i < libros.length - 1){
            cadena += ", ";
        }
    }
    
    return cadena;
}


/* 5. Actualizar el año de publicación de un libro
Pedir el título y un nuevo año, recorrer el arreglo y modificar ese objeto.*/

let añoModificar = prompt("Ingrese el año que desea modificar:");
let tituloBuscar= prompt("Ingrese el título del libro a buscar:");

ModificarAño(libros, tituloBuscar, añoModificar)

function ModificarAño(libros, titulo, año){
let encontrado = false;  // Al inicio: NO se ha encontrado nada

    for(let i = 0; i < libros.length; i++){
        
        if(libros[i].titulo === titulo){ //verifica si el libro es igual al que pedimos
    
            libros[i].año = año;  // 
            encontrado = true;  // Lo encontramos, Cambia a verdadero
             break;
    }
}
    // Después del bucle, verificamos:

    if(encontrado){  // Si es true (verdadero)
       console.log("Sí se encontró y modificó");

    } else{  // Si sigue siendo false (falso)
       console.log("No se encontró");
}
}