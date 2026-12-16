const entrada = require("readline-sync");

const nome = entrada.question("Nome do produto: ");
const preco = entrada.questionFloat("Preco: R$ ");
const quantidade = entrada.questionInt("Quantidade: ");

const produto = {
    id: 1,
    nome: nome,
    preco: preco,
    quantidade: quantidade
};

console.log("\nDados do produto:");
console.log(produto);
console.log(`Valor em estoque: R$ ${(produto.preco * produto.quantidade).toFixed(2)}`);
