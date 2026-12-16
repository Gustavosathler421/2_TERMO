const entrada = require("readline-sync");

const numero = entrada.questionInt("Digite um numero: ");

for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
}
