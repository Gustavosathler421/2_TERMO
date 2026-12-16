const entrada = require("readline-sync");

const n1 = entrada.questionFloat("Primeiro numero: ");
const n2 = entrada.questionFloat("Segundo numero: ");

console.log(`Soma: ${n1 + n2}`);
console.log(`Subtracao: ${n1 - n2}`);
console.log(`Multiplicacao: ${n1 * n2}`);
console.log(`Resto: ${n1 % n2}`);
