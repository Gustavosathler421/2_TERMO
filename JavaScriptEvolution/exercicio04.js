const entrada = require("readline-sync");

const nome = entrada.question("Nome do aluno: ");
let soma = 0;

for (let i = 1; i <= 4; i++) {
    const nota = entrada.questionFloat(`Nota ${i}: `);
    soma += nota;
}

const media = soma / 4;
console.log(`Media de ${nome}: ${media.toFixed(2)}`);
