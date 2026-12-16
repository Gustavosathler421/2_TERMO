const entrada = require("readline-sync");

const nome = entrada.question("Nome: ");
const media = entrada.questionFloat("Media: ");

if (media < 0 || media > 100) {
    console.log("Nota invalida.");
} else if (media >= 70) {
    console.log(`${nome}: Aprovado`);
} else if (media >= 50) {
    console.log(`${nome}: Recuperacao`);
} else {
    console.log(`${nome}: Reprovado`);
}
