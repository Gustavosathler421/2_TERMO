const entrada = require("readline-sync");

const produtos = [];

function adicionarProduto() {
    const nome = entrada.question("Nome do produto: ");
    produtos.push(nome);
    console.log("Produto adicionado.");
}

function listarProdutos() {
    console.log("\nProdutos:");
    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
    }
    for (let i = 0; i < produtos.length; i++) {
        console.log(`${i + 1} - ${produtos[i]}`);
    }
}

function pesquisarProduto() {
    const nome = entrada.question("Produto para pesquisar: ");
    let encontrado = false;

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].toLowerCase() === nome.toLowerCase()) {
            console.log(`Encontrado: ${produtos[i]}`);
            encontrado = true;
        }
    }

    if (encontrado === false) {
        console.log("Produto nao encontrado.");
    }
}

let opcao = -1;

while (opcao !== 0) {
    console.log("\n1 - Adicionar");
    console.log("2 - Listar");
    console.log("3 - Pesquisar");
    console.log("0 - Sair");

    opcao = entrada.questionInt("Escolha: ");

    if (opcao === 1) adicionarProduto();
    else if (opcao === 2) listarProdutos();
    else if (opcao === 3) pesquisarProduto();
    else if (opcao !== 0) console.log("Opcao invalida.");
}
