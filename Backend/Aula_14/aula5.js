const fs = require("node:fs");
const path = require("node:path");

const arquivo = path.join(__dirname, "materiais.json");

try {
    const texto = fs.readFileSync(arquivo, "utf8");
    const recuperados = JSON.parse(texto);
    console.log(recuperados[0].nome);
    console.log(`Quantidade: ${recuperados[0].quantidade}`);

} catch (erro) {
    console.log("Erro ao ler ou converter o arquivo JSON:", erro.message);
}
