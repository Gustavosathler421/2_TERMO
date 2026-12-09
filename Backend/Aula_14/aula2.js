function verificar(nome, quantidade) {
const nomeValido = typeof nome === "string" && nome.trim() !== "";
const quantidadeValida = Number.isInteger(quantidade) && quantidade >= 0;
if (nomeValido && quantidadeValida) {
    console.log("Pode cadastrar");
  } else {
    console.log("Dados Inválidos");
  }
}
verificar("Mouse");     

verificar("Mouse", 4);
verificar("Mouse", 0);
verificar("Mouse", -1);
verificar("", 4);
verificar("Mouse", 4);
