
window.addEventListener("load", () => {
  const enderecoSalvo = localStorage.getItem("endereco");
  if (!enderecoSalvo) return;

  const endereco = JSON.parse(enderecoSalvo);

  document.getElementById("cep").value = endereco.cep ?? "";
  document.getElementById("logradouro").value = endereco.logradouro ?? "";
  document.getElementById("bairro").value = endereco.bairro ?? "";
  document.getElementById("cidade").value = endereco.cidade ?? "";
  document.getElementById("estado").value = endereco.estado ?? "";
});

document.getElementById("cep").addEventListener("blur", function (event) {
  const cepInformado = event.target.value.replace(/\D/g, "");

  if (cepInformado.length !== 8) {
    alert("Por favor, insira um CEP válido com 8 dígitos.");
    return;
  }

  fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
    .then(response => response.json())
    .then(data => {
      if (data.erro) {
        alert("CEP não encontrado.");
        return;
      }

      document.getElementById("logradouro").value = data.logradouro;
      document.getElementById("bairro").value = data.bairro;
      document.getElementById("cidade").value = data.localidade;
      document.getElementById("estado").value = data.uf;

      const endereco = {
        cep: cepInformado,
        logradouro: data.logradouro,
        bairro: data.bairro,
        cidade: data.localidade,
        estado: data.uf
      };

      localStorage.setItem("endereco", JSON.stringify(endereco));
    })
    .catch(() => {
      alert("Erro ao buscar o CEP.");
    });
});

document.getElementById("btn").addEventListener("click", function () {
  alert("Formulário enviado!");
});
