const http = require("http");
const porta = 3000;
const express = require("express");  
const app = express();


app.get("/", (req, res) => {
  res.send("Rota raiz");
});

app.get("/sp", (req, res) => {
  res.send("São paulo");
});

app.get("/rj", (req, res) => {
  res.send("Rio de Janeiro");
});

app.use((req, res) => {
  res.status(404).send("Página não encontrada!");
});

app.listen(porta, () => {
  console.log("Servidor rodando");
  console.log("Endereco: http://localhost:" + porta);
});