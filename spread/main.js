// Se crea un arreglo llamado list1 con tres elementos.
const list1 = [1, 2, 3];

// Se crea un segundo arreglo llamado list2 con otros tres elementos.
const list2 = [4, 5, 6];

// El operador spread (...) extrae todos los elementos de cada arreglo.
// Primero copia los elementos de list1 y luego los de list2,
// creando un nuevo arreglo llamado list3.
const list3 = [...list1, ...list2];

// Muestra en la consola el contenido del primer arreglo.
console.log(list1); // [1, 2, 3]

// Muestra en la consola el contenido del segundo arreglo.
console.log(list2); // [4, 5, 6]

// Muestra el nuevo arreglo que contiene la unión de list1 y list2.
console.log(list3); // [1, 2, 3, 4, 5, 6]
