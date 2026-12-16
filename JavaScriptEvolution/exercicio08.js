const entrada = require("readline-sync");

let tentativas = 0;
let acesso = false;

while (tentativas < 3 && acesso === false) {
    const usuario = entrada.question("Usuario: ");
    const senha = entrada.question("Senha: ");

    if (usuario === "admin" && senha === "1234") {
        console.log("Acesso permitido.");
        acesso = true;
    } else {
        tentativas++;
        console.log("Dados incorretos.");
    }
}

if (acesso === false) {
    console.log("Acesso bloqueado.");
}
