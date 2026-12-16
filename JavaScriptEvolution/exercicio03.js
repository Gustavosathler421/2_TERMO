const entrada = require("readline-sync");

const produto = entrada.question("Nome do produto: ");
const preco = entrada.questionFloat("Preco unitario: R$ ");
const quantidade = entrada.questionInt("Quantidade: ");

const total = preco * quantidade;

console.log(`Produto: ${produto}`);
console.log(`Total: R$ ${total.toFixed(2)}`);
