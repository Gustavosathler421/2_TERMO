const entrada = require("readline-sync");
const fs = require("fs");

const produtos = [];
let opcao = -1;
let proximoId = 1;

while (opcao !== 0) {
    console.log("\n1 - Cadastrar produto");
    console.log("2 - Listar produtos");
    console.log("0 - Salvar e sair");

    opcao = entrada.questionInt("Escolha: ");

    if (opcao === 1) {
        const nome = entrada.question("Nome: ");
        const preco = entrada.questionFloat("Preco: R$ ");
        const quantidade = entrada.questionInt("Quantidade: ");

        produtos.push({
            id: proximoId,
            nome: nome,
            preco: preco,
            quantidade: quantidade
        });
        proximoId++;
    } else if (opcao === 2) {
        for (let i = 0; i < produtos.length; i++) {
            console.log(produtos[i]);
        }
    } else if (opcao !== 0) {
        console.log("Opcao invalida.");
    }
}

const dados = JSON.stringify(produtos, null, 2);
fs.writeFileSync("produtos.json", dados);
console.log("Produtos salvos em produtos.json.");
