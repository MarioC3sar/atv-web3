// Variáveis globais
let pessoas = [];
let carros = [];
let associacoes = [];

// URL base da API
const API_BASE = "/api";

// Inicializar aplicação
document.addEventListener("DOMContentLoaded", function () {
  configurarEventos();
  carregarDados();
});

// Configurar eventos
function configurarEventos() {
  // Formulários
  document
    .getElementById("formPessoa")
    .addEventListener("submit", salvarPessoa);
  document.getElementById("formCarro").addEventListener("submit", salvarCarro);
  document
    .getElementById("formAssociacao")
    .addEventListener("submit", criarAssociacao);

  // Modal
  document.getElementById("btnCancelar").addEventListener("click", fecharModal);

  // Fechar modal clicando fora
  window.addEventListener("click", function (event) {
    const modal = document.getElementById("modalConfirmacao");
    const modalMensagem = document.getElementById("modalMensagem");
    if (event.target === modal) {
      fecharModal();
    }
    if (event.target === modalMensagem) {
      fecharModalMensagem();
    }
  });
}

// Gerenciamento de abas
function showTab(tabName) {
  // Remover classe active de todas as abas
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.remove("active");
  });
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.classList.remove("active");
  });

  // Ativar aba selecionada
  document.getElementById(tabName).classList.add("active");
  event.target.classList.add("active");

  // Carregar dados específicos da aba
  if (tabName === "associacoes") {
    carregarSelectsPessoas();
    carregarSelectsCarros();
  }
}

// Carregar todos os dados
async function carregarDados() {
  await Promise.all([
    carregarPessoas(),
    carregarCarros(),
    carregarAssociacoes(),
  ]);
}

// === FUNÇÕES PARA PESSOAS ===

async function carregarPessoas() {
  try {
    const response = await fetch(`${API_BASE}/pessoas`);
    if (!response.ok) throw new Error("Erro ao carregar pessoas");

    pessoas = await response.json();
    renderizarTabelaPessoas();
  } catch (error) {
    console.error("Erro:", error);
    mostrarMensagem("Erro", "Erro ao carregar pessoas", "error");
  }
}

function renderizarTabelaPessoas() {
  const tbody = document.querySelector("#tabelaPessoas tbody");

  if (pessoas.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="4" class="empty-state">Nenhuma pessoa cadastrada</td></tr>';
    return;
  }

  tbody.innerHTML = pessoas
    .map(
      (pessoa) => `
        <tr>
            <td>${pessoa.id}</td>
            <td>${pessoa.nome}</td>
            <td>${pessoa.email}</td>
            <td class="actions">
                <button class="btn-warning" onclick="editarPessoa(${pessoa.id})">Editar</button>
                <button class="btn-danger" onclick="confirmarExclusaoPessoa(${pessoa.id})">Excluir</button>
            </td>
        </tr>
    `
    )
    .join("");
}

async function salvarPessoa(event) {
  event.preventDefault();

  const id = document.getElementById("pessoaId").value;
  const nome = document.getElementById("pessoaNome").value.trim();
  const email = document.getElementById("pessoaEmail").value.trim();

  if (!nome || !email) {
    mostrarMensagem("Erro", "Todos os campos são obrigatórios", "error");
    return;
  }

  try {
    const url = id ? `${API_BASE}/pessoas/${id}` : `${API_BASE}/pessoas`;
    const method = id ? "PUT" : "POST";

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nome, email }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Erro ao salvar pessoa");
    }

    const pessoa = await response.json();

    if (id) {
      const index = pessoas.findIndex((p) => p.id === parseInt(id));
      pessoas[index] = pessoa;
      mostrarMensagem("Sucesso", "Pessoa atualizada com sucesso!", "success");
    } else {
      pessoas.push(pessoa);
      mostrarMensagem("Sucesso", "Pessoa cadastrada com sucesso!", "success");
    }

    renderizarTabelaPessoas();
    limparFormularioPessoa();
  } catch (error) {
    console.error("Erro:", error);
    mostrarMensagem("Erro", error.message, "error");
  }
}

function editarPessoa(id) {
  const pessoa = pessoas.find((p) => p.id === id);
  if (!pessoa) return;

  document.getElementById("pessoaId").value = pessoa.id;
  document.getElementById("pessoaNome").value = pessoa.nome;
  document.getElementById("pessoaEmail").value = pessoa.email;

  document.getElementById("btnSalvarPessoa").textContent = "Atualizar";
  document.getElementById("btnCancelarPessoa").style.display = "inline-block";
}

function cancelarEdicaoPessoa() {
  limparFormularioPessoa();
}

function limparFormularioPessoa() {
  document.getElementById("formPessoa").reset();
  document.getElementById("pessoaId").value = "";
  document.getElementById("btnSalvarPessoa").textContent = "Cadastrar";
  document.getElementById("btnCancelarPessoa").style.display = "none";
}

function confirmarExclusaoPessoa(id) {
  const pessoa = pessoas.find((p) => p.id === id);
  if (!pessoa) return;

  mostrarModalConfirmacao(
    `Tem certeza que deseja excluir a pessoa "${pessoa.nome}"?`,
    () => excluirPessoa(id)
  );
}

async function excluirPessoa(id) {
  try {
    const response = await fetch(`${API_BASE}/pessoas/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Erro ao excluir pessoa");
    }

    pessoas = pessoas.filter((p) => p.id !== id);
    renderizarTabelaPessoas();
    mostrarMensagem("Sucesso", "Pessoa excluída com sucesso!", "success");
    fecharModal();
  } catch (error) {
    console.error("Erro:", error);
    mostrarMensagem("Erro", error.message, "error");
    fecharModal();
  }
}

// === FUNÇÕES PARA CARROS ===

async function carregarCarros() {
  try {
    const response = await fetch(`${API_BASE}/carros`);
    if (!response.ok) throw new Error("Erro ao carregar carros");

    carros = await response.json();
    renderizarTabelaCarros();
  } catch (error) {
    console.error("Erro:", error);
    mostrarMensagem("Erro", "Erro ao carregar carros", "error");
  }
}

function renderizarTabelaCarros() {
  const tbody = document.querySelector("#tabelaCarros tbody");

  if (carros.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="5" class="empty-state">Nenhum carro cadastrado</td></tr>';
    return;
  }

  tbody.innerHTML = carros
    .map(
      (carro) => `
        <tr>
            <td>${carro.id}</td>
            <td>${carro.modelo}</td>
            <td>${carro.marca}</td>
            <td>${carro.ano}</td>
            <td class="actions">
                <button class="btn-warning" onclick="editarCarro(${carro.id})">Editar</button>
                <button class="btn-danger" onclick="confirmarExclusaoCarro(${carro.id})">Excluir</button>
            </td>
        </tr>
    `
    )
    .join("");
}

async function salvarCarro(event) {
  event.preventDefault();

  const id = document.getElementById("carroId").value;
  const modelo = document.getElementById("carroModelo").value.trim();
  const marca = document.getElementById("carroMarca").value.trim();
  const ano = parseInt(document.getElementById("carroAno").value);

  if (!modelo || !marca || !ano) {
    mostrarMensagem("Erro", "Todos os campos são obrigatórios", "error");
    return;
  }

  try {
    const url = id ? `${API_BASE}/carros/${id}` : `${API_BASE}/carros`;
    const method = id ? "PUT" : "POST";

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ modelo, marca, ano }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Erro ao salvar carro");
    }

    const carro = await response.json();

    if (id) {
      const index = carros.findIndex((c) => c.id === parseInt(id));
      carros[index] = carro;
      mostrarMensagem("Sucesso", "Carro atualizado com sucesso!", "success");
    } else {
      carros.push(carro);
      mostrarMensagem("Sucesso", "Carro cadastrado com sucesso!", "success");
    }

    renderizarTabelaCarros();
    limparFormularioCarro();
  } catch (error) {
    console.error("Erro:", error);
    mostrarMensagem("Erro", error.message, "error");
  }
}

function editarCarro(id) {
  const carro = carros.find((c) => c.id === id);
  if (!carro) return;

  document.getElementById("carroId").value = carro.id;
  document.getElementById("carroModelo").value = carro.modelo;
  document.getElementById("carroMarca").value = carro.marca;
  document.getElementById("carroAno").value = carro.ano;

  document.getElementById("btnSalvarCarro").textContent = "Atualizar";
  document.getElementById("btnCancelarCarro").style.display = "inline-block";
}

function cancelarEdicaoCarro() {
  limparFormularioCarro();
}

function limparFormularioCarro() {
  document.getElementById("formCarro").reset();
  document.getElementById("carroId").value = "";
  document.getElementById("btnSalvarCarro").textContent = "Cadastrar";
  document.getElementById("btnCancelarCarro").style.display = "none";
}

function confirmarExclusaoCarro(id) {
  const carro = carros.find((c) => c.id === id);
  if (!carro) return;

  mostrarModalConfirmacao(
    `Tem certeza que deseja excluir o carro "${carro.marca} ${carro.modelo}"?`,
    () => excluirCarro(id)
  );
}

async function excluirCarro(id) {
  try {
    const response = await fetch(`${API_BASE}/carros/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Erro ao excluir carro");
    }

    carros = carros.filter((c) => c.id !== id);
    renderizarTabelaCarros();
    mostrarMensagem("Sucesso", "Carro excluído com sucesso!", "success");
    fecharModal();
  } catch (error) {
    console.error("Erro:", error);
    mostrarMensagem("Erro", error.message, "error");
    fecharModal();
  }
}

// === FUNÇÕES PARA ASSOCIAÇÕES ===

async function carregarAssociacoes() {
  try {
    const response = await fetch(`${API_BASE}/associacoes`);
    if (!response.ok) throw new Error("Erro ao carregar associações");

    associacoes = await response.json();
    renderizarTabelaAssociacoes();
  } catch (error) {
    console.error("Erro:", error);
    mostrarMensagem("Erro", "Erro ao carregar associações", "error");
  }
}

function renderizarTabelaAssociacoes() {
  const tbody = document.querySelector("#tabelaAssociacoes tbody");

  if (associacoes.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="7" class="empty-state">Nenhuma associação criada</td></tr>';
    return;
  }

  tbody.innerHTML = associacoes
    .map(
      (associacao) => `
        <tr>
            <td>${associacao.id}</td>
            <td>${associacao.pessoa.nome}</td>
            <td>${associacao.pessoa.email}</td>
            <td>${associacao.carro.modelo}</td>
            <td>${associacao.carro.marca}</td>
            <td>${associacao.carro.ano}</td>
            <td class="actions">
                <button class="btn-danger" onclick="confirmarExclusaoAssociacao(${associacao.id})">Excluir</button>
            </td>
        </tr>
    `
    )
    .join("");
}

async function carregarSelectsPessoas() {
  const select = document.getElementById("selectPessoa");
  select.innerHTML = '<option value="">Selecione uma pessoa</option>';

  pessoas.forEach((pessoa) => {
    const option = document.createElement("option");
    option.value = pessoa.id;
    option.textContent = `${pessoa.nome} (${pessoa.email})`;
    select.appendChild(option);
  });
}

async function carregarSelectsCarros() {
  const select = document.getElementById("selectCarro");
  select.innerHTML = '<option value="">Selecione um carro</option>';

  carros.forEach((carro) => {
    const option = document.createElement("option");
    option.value = carro.id;
    option.textContent = `${carro.marca} ${carro.modelo} (${carro.ano})`;
    select.appendChild(option);
  });
}

async function criarAssociacao(event) {
  event.preventDefault();

  const pessoaId = parseInt(document.getElementById("selectPessoa").value);
  const carroId = parseInt(document.getElementById("selectCarro").value);

  if (!pessoaId || !carroId) {
    mostrarMensagem("Erro", "Selecione uma pessoa e um carro", "error");
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/associacoes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ pessoaId, carroId }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Erro ao criar associação");
    }

    const associacao = await response.json();
    associacoes.push(associacao);

    renderizarTabelaAssociacoes();
    document.getElementById("formAssociacao").reset();
    mostrarMensagem("Sucesso", "Associação criada com sucesso!", "success");
  } catch (error) {
    console.error("Erro:", error);
    mostrarMensagem("Erro", error.message, "error");
  }
}

function confirmarExclusaoAssociacao(id) {
  const associacao = associacoes.find((a) => a.id === id);
  if (!associacao) return;

  mostrarModalConfirmacao(
    `Tem certeza que deseja excluir a associação entre "${associacao.pessoa.nome}" e "${associacao.carro.marca} ${associacao.carro.modelo}"?`,
    () => excluirAssociacao(id)
  );
}

async function excluirAssociacao(id) {
  try {
    const response = await fetch(`${API_BASE}/associacoes/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Erro ao excluir associação");
    }

    associacoes = associacoes.filter((a) => a.id !== id);
    renderizarTabelaAssociacoes();
    mostrarMensagem("Sucesso", "Associação excluída com sucesso!", "success");
    fecharModal();
  } catch (error) {
    console.error("Erro:", error);
    mostrarMensagem("Erro", error.message, "error");
    fecharModal();
  }
}

// === FUNÇÕES DE MODAL ===

function mostrarModalConfirmacao(mensagem, callback) {
  document.getElementById("mensagemConfirmacao").textContent = mensagem;
  document.getElementById("btnConfirmar").onclick = callback;
  document.getElementById("modalConfirmacao").style.display = "block";
}

function fecharModal() {
  document.getElementById("modalConfirmacao").style.display = "none";
}

function mostrarMensagem(titulo, mensagem, tipo) {
  document.getElementById("tituloMensagem").textContent = titulo;
  document.getElementById("textoMensagem").textContent = mensagem;

  const modal = document.getElementById("modalMensagem");
  const modalContent = modal.querySelector(".modal-content");

  // Remover classes de tipo anteriores
  modalContent.classList.remove("success", "error", "warning");

  // Adicionar classe do tipo
  if (tipo) {
    modalContent.classList.add(tipo);
  }

  modal.style.display = "block";
}

function fecharModalMensagem() {
  document.getElementById("modalMensagem").style.display = "none";
}
