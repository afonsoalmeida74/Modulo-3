
// EX07 - Array Toolkit

// 1. MAP - Criar um novo array com os valores alterados
function myMap(array, funcao) {
    let resultado = [];

    for (let i = 0; i < array.length; i++) {
        resultado.push(funcao(array[i]));
    }

    return resultado;
}

// 2. FILTER - Filtrar elementos
function myFilter(array, funcao) {
    let resultado = [];

    for (let i = 0; i < array.length; i++) {
        if (funcao(array[i])) {
            resultado.push(array[i]);
        }
    }

    return resultado;
}

// 3. FIND - Encontrar o primeiro elemento
function myFind(array, funcao) {

    for (let i = 0; i < array.length; i++) {
        if (funcao(array[i])) {
            return array[i];
        }
    }

    return undefined;
}

// 4. REDUCE - Reduzir o array a um único valor
function myReduce(array, funcao, inicial) {
    let resultado = inicial;

    for (let i = 0; i < array.length; i++) {
        resultado = funcao(resultado, array[i]);
    }

    return resultado;
}

// 5. INCLUDES - Verificar se existe um elemento
function myIncludes(array, valor) {

    for (let i = 0; i < array.length; i++) {
        if (array[i] === valor) {
            return true;
        }
    }

    return false;
}

// 6. REVERSE - Inverter um array
function myReverse(array) {
    let resultado = [];

    for (let i = array.length - 1; i >= 0; i--) {
        resultado.push(array[i]);
    }

    return resultado;
}

// Testar funções
let numeros = [1, 2, 3, 4, 5];

console.log("Array original:", numeros);

// MAP
let dobrados = myMap(numeros, function(numero) {
    return numero * 2;
});

console.log("MAP:", dobrados);

// FILTER
let pares = myFilter(numeros, function(numero) {
    return numero % 2 === 0;
});

console.log("FILTER:", pares);

// FIND
let encontrado = myFind(numeros, function(numero) {
    return numero > 3;
});

console.log("FIND:", encontrado);

// REDUCE
let soma = myReduce(numeros, function(total, numero) {
    return total + numero;
}, 0);

console.log("REDUCE:", soma);

// INCLUDES
console.log("INCLUDES:", myIncludes(numeros, 3));

// REVERSE
console.log("REVERSE:", myReverse(numeros));
