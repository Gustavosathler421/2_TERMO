const entrada = require("readline-sync");

const compra = entrada.questionFloat("Valor da compra: R$ ");
let desconto = 0;

if (compra >= 500) {
    desconto = 0.15;
} else if (compra >= 300) {
    desconto = 0.10;
} else if (compra >= 100) {
    desconto = 0.05;
}

const valorDesconto = compra * desconto;
const total = compra - valorDesconto;

console.log(`Valor original: R$ ${compra.toFixed(2)}`);
console.log(`Desconto: R$ ${valorDesconto.toFixed(2)}`);
console.log(`Total: R$ ${total.toFixed(2)}`);
