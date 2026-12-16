const entrada = require("readline-sync");

const produtos = [];
let proximoId = 1;
let opcao = -1;

while (opcao !== 0) {
    console.log("\n1 - Cadastrar");
    console.log("2 - Listar");
    console.log("0 - Sair");

    opcao = entrada.questionInt("Escolha: ");

    if (opcao === 1) {
        const nome = entrada.question("Nome: ");
        const preco = entrada.questionFloat("Preco: R$ ");
        const quantidade = entrada.questionInt("Quantidade: ");

        const produto = {
            id: proximoId,
            nome: nome,
            preco: preco,
            quantidade: quantidade
        };

        produtos.push(produto);
        proximoId++;
        console.log("Produto cadastrado.");
    } else if (opcao === 2) {
        for (let i = 0; i < produtos.length; i++) {
            console.log(produtos[i]);
        }
    } else if (opcao !== 0) {
        console.log("Opcao invalida.");
    }
}
