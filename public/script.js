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
        item.id = "card-" + lenda.id;
        item.textContent = lenda.nome + " - " + lenda.classe;

        // Banner com as iniciais e a classe da lenda.
        const banner = document.createElement("div");
        banner.className = "banner";
        banner.dataset.letra = lenda.nome.split(/\s+/).map(p => p[0]).join("").slice(0, 2).toUpperCase();
        banner.dataset.classe = lenda.classe.toLowerCase();
        banner.textContent = "APX // ID " + String(lenda.id).padStart(3, "0");
        item.prepend(banner);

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
