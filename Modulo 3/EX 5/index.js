
// EX04 - Functions

// Somar
function add(a, b) {
    return a + b;
}

// Subtrair
function subtract(a, b) {
    return a - b;
}

// Multiplicar
function multiply(a, b) {
    return a * b;
}

// Dividir
function divide(a, b) {
    if (b === 0) {
        return "Erro: divisão por zero!";
    }

    return a / b;
}

// Média
function average(numeros) {
    if (numeros.length === 0) {
        return 0;
    }

    let soma = 0;

    for (let i = 0; i < numeros.length; i++) {
        soma += numeros[i];
    }

    return soma / numeros.length;
}

// Máximo
function max(numeros) {
    let maior = numeros[0];

    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] > maior) {
            maior = numeros[i];
        }
    }

    return maior;
}

// Mínimo
function min(numeros) {
    let menor = numeros[0];

    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] < menor) {
            menor = numeros[i];
        }
    }

    return menor;
}

// Testar funções
console.log("Soma:", add(10, 5));
console.log("Subtração:", subtract(10, 5));
console.log("Multiplicação:", multiply(10, 5));
console.log("Divisão:", divide(10, 5));

let valores = [10, 20, 30, 40, 50];

console.log("Média:", average(valores));
console.log("Máximo:", max(valores));
console.log("Mínimo:", min(valores));
