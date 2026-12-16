const entrada = require("readline-sync");

const produtos = [
    { id: 1, nome: "Mouse", preco: 89.90, quantidade: 10 },
    { id: 2, nome: "Teclado", preco: 150, quantidade: 5 }
];

function buscarIndice(produtos, id) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            return i;
        }
    }
    return -1;
}

const id = entrada.questionInt("Digite o ID: ");
const indice = buscarIndice(produtos, id);

if (indice !== -1) {
    console.log(produtos[indice]);
} else {
    console.log("Produto nao encontrado.");
}
