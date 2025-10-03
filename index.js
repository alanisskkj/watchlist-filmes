const express = require("express");
const app = express();
const port = 3000;

// ESSA LINHA É MUITO IMPORTANTE!
// Ela "ensina" o Express a ler e interpretar o formato JSON no corpo das requisições.
app.use(express.json());

let filmes = [
  { id: 1, titulo: "Stranger Things", genero: "Ficção", status: "Assistido" },
  { id: 2, titulo: "Interestelar", genero: "Aventura", status: "Assistindo" },
  { id: 3, titulo: "Matrix", genero: "Ficçâo ciêntifica", status: "Assistido" },
  { id: 4, titulo: "Toy Story 5", genero: "Animação", status: "Assitir" },
  { id: 5, titulo: "Game of thrones", genero: "Drama", status: "Assitir" },
];

app.get("/", (req, res) => {
    res.send("Bem-vindo à API da Watchlist! Para ver os filmes, acesse /filmes");
});

app.get("/filmes", (req, res) => {
  res.json(filmes);
});

//adicionar filme
app.post("/filmes", (req, res) => {
  const novoFilme = req.body;

  filmes.push(novoFilme);

  res
    .status(201)
    .json({ mensagem: "Filme/Série adicionado com sucesso!", novoFilme });
});

app.put("/filmes/:id", (req, res) => {
  const id = Number(req.params.id);
  
  const {titulo, genero, status } = req.body;

  filmes = filmes.filter((filme) => filme.id !== id);
  filmes.push({
    id,
    titulo,
    genero,
    status,
  });

  res.json({ mensagem: "Filme/Série atualizado com sucesso!", filmes });
});

app.delete("/filmes/:id", (req, res) => {
  const id = Number(req.params.id);

  filmes = filmes.filter((filme) => filme.id !== id);

  res.json({ mensagem: "Filme/Série removido com sucesso!", id });
});


app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:3000`);
});