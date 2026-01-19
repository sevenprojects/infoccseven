function abrirPainel() {
  document.getElementById("painel").classList.add("ativo");
}

function fecharPainel() {
  document.getElementById("painel").classList.remove("ativo");
}

function salvar() {
  const final = document.getElementById("inputFinal").value;
  const total = parseFloat(document.getElementById("inputTotal").value);
  const usado = parseFloat(document.getElementById("inputUsado").value);
  const cor = document.getElementById("inputCor").value;

  const disponivel = total - usado;
  const porcentagem = (usado / total) * 100;

  document.getElementById("finalCartao").innerText = "•••• " + final;
  document.getElementById("total").innerText = formatar(total);
  document.getElementById("utilizado").innerText = formatar(usado);
  document.getElementById("disponivel").innerText = formatar(disponivel);

  document.getElementById("barra").style.width = porcentagem + "%";

  const header = document.getElementById("header");
  header.className = "header " + cor;

  fecharPainel();
}

function formatar(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}
