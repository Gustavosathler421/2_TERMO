const entrada = require("readline-sync");

function somar(a, b) {
    return a + b;
}

function subtrair(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    if (b === 0) {
        return "Nao e possivel dividir por zero.";
    }
    return a / b;
}

const n1 = entrada.questionFloat("Primeiro numero: ");
const n2 = entrada.questionFloat("Segundo numero: ");

let opcao = 0;

while (opcao !== 5) {
    console.log("\n1 - Somar");
    console.log("2 - Subtrair");
    console.log("3 - Multiplicar");
    console.log("4 - Dividir");
    console.log("5 - Sair");

    opcao = entrada.questionInt("Escolha: ");

    if (opcao === 1) {
        console.log(`Resultado: ${somar(n1, n2)}`);
    } else if (opcao === 2) {
        console.log(`Resultado: ${subtrair(n1, n2)}`);
    } else if (opcao === 3) {
        console.log(`Resultado: ${multiplicar(n1, n2)}`);
    } else if (opcao === 4) {
        console.log(`Resultado: ${dividir(n1, n2)}`);
    } else if (opcao !== 5) {
        console.log("Opcao invalida.");
    }
}
