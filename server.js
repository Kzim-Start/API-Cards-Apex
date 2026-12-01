const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let lendas = [
    { id: 1, nome: "Ash", classe: "Combate" },
    { id: 2, nome: "Crypto", classe: "Batedor" },
    { id: 3, nome: "Lifeline", classe: "Suporte" }
];
let proximoId = 4;

function validar(dados) {
    return dados && typeof dados.nome === "string" && dados.nome.trim()
        && typeof dados.classe === "string" && dados.classe.trim();
}

// Listar
app.get("/api/lendas", (req, res) => {
    res.json(lendas);
});

// Cadastrar
app.post("/api/lendas", (req, res) => {
    if (!validar(req.body)) {
        return res.status(400).json({ erro: "Informe nome e classe." });
    }
    const lenda = {
        id: proximoId++,
        nome: req.body.nome.trim(),
        classe: req.body.classe.trim()
    };
    lendas.push(lenda);
    res.status(201).json(lenda);
});

// Editar
app.put("/api/lendas/:id", (req, res) => {
    const lenda = lendas.find(l => l.id === Number(req.params.id));
    if (!lenda) return res.status(404).json({ erro: "Lenda não encontrada." });
    if (!validar(req.body)) {
        return res.status(400).json({ erro: "Informe nome e classe." });
    }
    lenda.nome = req.body.nome.trim();
    lenda.classe = req.body.classe.trim();
    res.json(lenda);
});

// Excluir
app.delete("/api/lendas/:id", (req, res) => {
    const id = Number(req.params.id);
    if (!lendas.some(l => l.id === id)) {
        return res.status(404).json({ erro: "Lenda não encontrada." });
    }
    lendas = lendas.filter(l => l.id !== id);
    res.json({ mensagem: "Lenda excluída." });
});

app.listen(3000, () => console.log("Servidor: http://localhost:3000"));
