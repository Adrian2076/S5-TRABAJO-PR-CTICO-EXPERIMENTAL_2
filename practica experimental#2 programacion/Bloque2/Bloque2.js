/*6. Implementar una pila de libros (push)
Crear una pila vacía e ir agregando libros con push().*/
debugger
let libros = []; //arreglo vacio 
let cantidad = prompt("¿Cuántos libros quieres agregar?");

for ( let i =0; i < cantidad; i++){

    let titulo = prompt("Ingrese titulo del libro:");
    let autor = prompt("Ingrese autor del libro:");
    let año = prompt("Ingrese fecha de publicación:");

    libros.push({  // ← Un push por cada iteración
            
        titulo: titulo,
        autor: autor,
        año: año
    });
}
    console.log(`Se agregaron ${cantidad} libros`);
    console.log("Pila de libros:", libros);


/* 7. Eliminar el último libro ingresado (pop)
Aplicar pop() a la pila y mostrar el libro eliminado. */

Eliminarlibros(libros)

function Eliminarlibros(libros){
    let final = libros.pop(); //.pop() elimina siempre el ultimo dato
    console.log("Pila actualizada:", libros);
    console.log("Libro eliminado:",final);

}

/*8. Ver el libro en la cima de la pila (peek)
Mostrar el último libro ingresado sin eliminarlo.*/

Ultimolibro(libros)

function Ultimolibro(libros){

    let ultimo = libros[libros.length - 1];
    console.log("el ultimo libro ingresado es:", ultimo);  //Mostrar el último libro ingresado sin eliminarlo.
}

/* 9. Verificar si la pila está vacía (isEmpty)
Mostrar un mensaje según corresponda: “La pila está vacía” o “La pila tiene X libros”. */

Verificarpila(libros)
function Verificarpila(libros){

    if (libros.length === 0){
        console.log("La pila está vacía");

    } else {
        console.log("La pila tiene " + libros.length + " libros");
    }

    }

/* 10. Vaciar completamente la pila
Aplicar pop() en un ciclo hasta que la pila quede vacía. Mostrar mensaje: “La pila se ha
vaciado completamente”. */
vaciarPila(libros)

function vaciarPila(libros){
    for(let i = libros.length; i > 0; i--){
        // Este es un bucle for descendente, ejemplo:
        // let i = libros.length, si hay 3 libros entonces i = 3
        // Condición: 3 > 0 (true), entonces entra al bucle
        // i-- resta 1 en cada iteración: 3 → 2 → 1 → 0
        // Cuando i = 0, la condición 0 > 0 es false y se detiene          

        libros.pop(); // pop() elimina el último elemento de la pila
                      // Se ejecuta 3 veces hasta vaciar completamente                       
    }
    console.log("La pila se ha vaciado completamente");
}