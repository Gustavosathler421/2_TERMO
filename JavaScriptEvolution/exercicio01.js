const entrada = require('readline-sync');

const nome = entrada.question("Qual o seu nome? ");
const idade = entrada.questionFloat("Digite seu idade: ");
const cidade = entrada.question("Digite sua Cidade: ");

console.log("\n----------------------------");
console.log(`Ola, ${nome}! Voce tem ${idade} anos e mora em ${cidade}.`)
console.log("----------------------------");
