console.log("Hola por quinta vez");

/**
 * Formas de declar un arreglo en JS
 */
function declararUnArreglo(){
    const myArray = []; //empty array
    const myArray2 = new Array(); //empty array con la función Array

    const myArray3 = [5]; //Array con un elemento
    const myArray4 = new Array(5); //Array con 5 elementos undefine

    console.log(myArray3);
    console.log(myArray4);
}
/**
 * Acceso a los elementos de un arreglo
 * Usando el indice del elemento
 */
function accesoAElementos(index,numbers){
    return console.log(`El valor del indice ${index} es ${numbers[index]}`)
}

function recorrerArregloConForOf( arreglo ) {
    for (const elemento of arreglo) {
        console.log(`Elemento: ${elemento}`);
    }
}

function borrarPrimerElemento(arreglo){
    arreglo.shift();
}

function borrarUltimoElemento(arreglo){
    arreglo.pop();
}

//declararUnArreglo();
//accesoAElementos(1,[1,2,3,4]);
//accesoAElementos(3,[14,23,36,45,56]);