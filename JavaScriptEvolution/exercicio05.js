const entrada = require('readline-sync');

const nome = entrada.question("Nome do Aluno: ");
const media = entrada.questionFloat("media: ");

console.log(`\nMedia final de ${nome}: ${media.toFixed(1)}`);

if (media >= 70)  {
    console.log("SITUACAO: APROVADO!");
} else if (media >= 50 && media < 70) {
    console.log("SITUACAO: RECUPERACAO");
} else {
    console.log("SITUACAO: REPROVADO");
}