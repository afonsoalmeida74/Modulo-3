
// EX03 - Loops

// 1. Contar números de 1 a 10
console.log("=== CONTAGEM ===");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// 2. Calcular a soma de 1 a 10
console.log("=== SOMA ===");

let soma = 0;

for (let i = 1; i <= 10; i++) {
    soma += i;
}

console.log("Soma:", soma);

// 3. Encontrar o número máximo
console.log("=== MÁXIMO ===");

let numeros = [10, 25, 5, 40, 15];
let maximo = numeros[0];

for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > maximo) {
        maximo = numeros[i];
    }
}

console.log("Número máximo:", maximo);

// 4. Produzir uma tabuada
console.log("=== TABUADA ===");

let numero = 5;

for (let i = 1; i <= 10; i++) {
    console.log(numero + " x " + i + " = " + (numero * i));
}
