const formulario = document.getElementById("formulario");
const lista = document.getElementById("lista");
const nome = document.getElementById("nome");
const classe = document.getElementById("classe");

// Envia uma requisição para a API.
async function api(metodo = "GET", id = "", dados) {
    try {
        const resposta = await fetch("/api/lendas" + id, {
            method: metodo,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });
        const resultado = await resposta.json();
        if (!resposta.ok) throw new Error(resultado.erro);
        return resultado;
    } catch (erro) {
        alert(erro.message);
        return null;
    }
}

// Busca e mostra as lendas.
async function carregar() {
    const lendas = await api();
    if (!lendas) return;
    lista.innerHTML = "";

    for (const lenda of lendas) {
        const item = document.createElement("li");
        item.textContent = lenda.nome + " - " + lenda.classe;

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.onclick = () => editarLenda(lenda);

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.onclick = () => excluirLenda(lenda.id);

        item.append(editar, excluir);
        lista.appendChild(item);
    }
}

// Cadastra usando os valores do formulário.
formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    if (await api("POST", "", { nome: nome.value, classe: classe.value })) {
        formulario.reset();
        carregar();
    }
});

async function editarLenda(lenda) {
    const nome = prompt("Novo nome:", lenda.nome);
    if (!nome) return;
    const classe = prompt("Nova classe:", lenda.classe);
    if (!classe) return;
    if (await api("PUT", "/" + lenda.id, { nome, classe })) carregar();
}

async function excluirLenda(id) {
    if (confirm("Excluir esta lenda?")) {
        if (await api("DELETE", "/" + id)) carregar();
    }
}

carregar();
