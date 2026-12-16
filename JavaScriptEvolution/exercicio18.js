const entrada = require("readline-sync");
const fs = require("fs");

let produtos = [];

if (fs.existsSync("produtos.json")) {
    const dados = fs.readFileSync("produtos.json", "utf8");
    produtos = JSON.parse(dados);
} else {
    console.log("Arquivo produtos.json nao encontrado.");
}

let unidades = 0;
let valorTotal = 0;

console.log("\nProdutos cadastrados:");

for (let i = 0; i < produtos.length; i++) {
    const produto = produtos[i];
    const valor = produto.preco * produto.quantidade;

    console.log(`${produto.nome}: ${produto.quantidade} x R$ ${produto.preco.toFixed(2)} = R$ ${valor.toFixed(2)}`);

    unidades += produto.quantidade;
    valorTotal += valor;
}

const id = entrada.questionInt("\nDigite um ID para pesquisar: ");
let encontrado = false;

for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === id) {
        console.log(produtos[i]);
        encontrado = true;
    }
}

if (encontrado === false) {
    console.log("Produto nao encontrado.");
}

console.log(`Total de registros: ${produtos.length}`);
console.log(`Total de unidades: ${unidades}`);
console.log(`Valor do estoque: R$ ${valorTotal.toFixed(2)}`);
