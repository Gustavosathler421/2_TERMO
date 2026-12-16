const entrada = require("readline-sync");
const fs = require("fs");

let produtos = [];
let proximoId = 1;

function carregarProdutos() {
    if (fs.existsSync("produtos.json")) {
        const dados = fs.readFileSync("produtos.json", "utf8");
        const informacoes = JSON.parse(dados);
        produtos = informacoes.produtos;
        proximoId = informacoes.proximoId;
    }
}

function salvarProdutos() {
    const dados = {
        produtos: produtos,
        proximoId: proximoId
    };

    fs.writeFileSync("produtos.json", JSON.stringify(dados, null, 2));
}

function buscarIndice(id) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) return i;
    }
    return -1;
}

function cadastrarProduto() {
    const nome = entrada.question("Nome: ");
    const preco = entrada.questionFloat("Preco: R$ ");
    const quantidade = entrada.questionInt("Quantidade: ");

    if (nome.trim() === "" || !Number.isFinite(preco) || preco <= 0 || quantidade < 0) {
        console.log("Dados invalidos.");
        return;
    }

    produtos.push({
        id: proximoId,
        nome: nome,
        preco: preco,
        quantidade: quantidade
    });

    proximoId++;
    salvarProdutos();
    console.log("Produto cadastrado.");
}

function listarProdutos() {
    if (produtos.length === 0) console.log("Nenhum produto cadastrado.");

    for (let i = 0; i < produtos.length; i++) {
        console.log(produtos[i]);
    }
}

function consultarProduto() {
    const id = entrada.questionInt("ID: ");
    const indice = buscarIndice(id);

    if (indice === -1) console.log("Produto nao encontrado.");
    else console.log(produtos[indice]);
}

function atualizarProduto() {
    const id = entrada.questionInt("ID: ");
    const indice = buscarIndice(id);

    if (indice === -1) {
        console.log("Produto nao encontrado.");
    } else {
        const nome = entrada.question("Novo nome: ");
        const preco = entrada.questionFloat("Novo preco: R$ ");
        const quantidade = entrada.questionInt("Nova quantidade: ");

        if (nome.trim() === "" || !Number.isFinite(preco) || preco <= 0 || quantidade < 0) {
            console.log("Dados invalidos.");
        } else {
            produtos[indice].nome = nome;
            produtos[indice].preco = preco;
            produtos[indice].quantidade = quantidade;
            salvarProdutos();
            console.log("Produto atualizado.");
        }
    }
}

function excluirProduto() {
    const id = entrada.questionInt("ID: ");
    const indice = buscarIndice(id);

    if (indice === -1) {
        console.log("Produto nao encontrado.");
    } else {
        produtos.splice(indice, 1);
        salvarProdutos();
        console.log("Produto excluido.");
    }
}

let opcao = -1;
carregarProdutos();

while (opcao !== 0) {
    console.log("\n=== SISTEMA DE PRODUTOS ===");
    console.log("1 - Cadastrar");
    console.log("2 - Listar");
    console.log("3 - Consultar por ID");
    console.log("4 - Atualizar");
    console.log("5 - Excluir");
    console.log("0 - Sair");

    opcao = entrada.questionInt("Escolha: ");

    if (opcao === 1) cadastrarProduto();
    else if (opcao === 2) listarProdutos();
    else if (opcao === 3) consultarProduto();
    else if (opcao === 4) atualizarProduto();
    else if (opcao === 5) excluirProduto();
    else if (opcao !== 0) console.log("Opcao invalida.");
}

console.log("Encerrando sistema...");
