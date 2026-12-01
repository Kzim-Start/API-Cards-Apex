# Apex Legends - CRUD simples

Projeto de Programação Web — Kauan C. dos Santos.

Catálogo de lendas com HTML, CSS, JavaScript e uma API REST em Node.js + Express. Os dados ficam em um array em memória, sem banco de dados. Ao reiniciar o servidor, voltam os três registros iniciais.

## Executar

```bash
npm install
npm start
```

Abra http://localhost:3000 no navegador.

## Arquivos

- server.js: servidor e operações do CRUD.
- public/index.html: formulário e lista.
- public/style.css: aparência básica e layout adaptável.
- public/script.js: eventos, DOM e Fetch API.

## Rotas

| Método | Rota | Ação |
|---|---|---|
| GET | /api/lendas | Listar |
| POST | /api/lendas | Cadastrar |
| PUT | /api/lendas/:id | Editar |
| DELETE | /api/lendas/:id | Excluir |

O navegador usa fetch() para enviar requisições. O Express recebe as requisições, manipula o array e devolve JSON. O JavaScript atualiza a lista após cada operação.

Status HTTP: 200 (sucesso), 201 (criado), 400 (dados inválidos), 404 (não encontrado).
