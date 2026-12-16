const entrada = require("readline-sync");

const notas = [];
let soma = 0;
let maiores = 0;
let menores = 0;

for (let i = 0; i < 5; i++) {
    const nota = entrada.questionFloat(`Nota ${i + 1}: `);
    notas.push(nota);
    soma += nota;

    if (nota >= 70) {
        maiores++;
    } else {
        menores++;
    }
}

function maiorNota(lista) {
    let maior = lista[0];
    for (let i = 1; i < lista.length; i++) {
        if (lista[i] > maior) maior = lista[i];
    }
    return maior;
}

function menorNota(lista) {
    let menor = lista[0];
    for (let i = 1; i < lista.length; i++) {
        if (lista[i] < menor) menor = lista[i];
    }
    return menor;
}

console.log(`Maior: ${maiorNota(notas)}`);
console.log(`Menor: ${menorNota(notas)}`);
console.log(`Media: ${soma / notas.length}`);
console.log(`Notas >= 70: ${maiores}`);
console.log(`Notas abaixo de 70: ${menores}`);
