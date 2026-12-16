const entrada = require("readline-sync");

const produtos = [];
let proximoId = 1;

function buscarIndice(produtos, id) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) return i;
    }
    return -1;
}

function cadastrarProduto() {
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
    console.log("Produto cadastrado.");
}

function listarProdutos() {
    for (let i = 0; i < produtos.length; i++) {
        console.log(produtos[i]);
    }
}

function atualizarProduto() {
    const id = entrada.questionInt("ID do produto: ");
    const indice = buscarIndice(produtos, id);

    if (indice === -1) {
        console.log("Produto nao encontrado.");
    } else {
        produtos[indice].nome = entrada.question("Novo nome: ");
        produtos[indice].preco = entrada.questionFloat("Novo preco: R$ ");
        produtos[indice].quantidade = entrada.questionInt("Nova quantidade: ");
        console.log("Produto atualizado.");
    }
}

function excluirProduto() {
    const id = entrada.questionInt("ID do produto: ");
    const indice = buscarIndice(produtos, id);

    if (indice === -1) {
        console.log("Produto nao encontrado.");
    } else {
        produtos.splice(indice, 1);
        console.log("Produto excluido.");
    }
}

let opcao = -1;

while (opcao !== 0) {
    console.log("\n1 - Cadastrar");
    console.log("2 - Listar");
    console.log("3 - Buscar");
    console.log("4 - Atualizar");
    console.log("5 - Excluir");
    console.log("0 - Sair");

    opcao = entrada.questionInt("Escolha: ");

    if (opcao === 1) {
        cadastrarProduto();
    } else if (opcao === 2) {
        listarProdutos();
    } else if (opcao === 3) {
        const id = entrada.questionInt("ID: ");
        const indice = buscarIndice(produtos, id);
        if (indice === -1) console.log("Produto nao encontrado.");
        else console.log(produtos[indice]);
    } else if (opcao === 4) {
        atualizarProduto();
    } else if (opcao === 5) {
        excluirProduto();
    } else if (opcao !== 0) {
        console.log("Opcao invalida.");
    }
}
