import express from "express";
import db from "./src/config/database.js";
import fornecedorRouter from "./src/routers/fornecedor.routers.js"; // <-- Importamos o Router novo

const app = express();
const PORT = 3000;

app.use(express.json());

// Ativamos o roteador de fornecedores no Express
app.use(fornecedorRouter); // <-- Adicionamos aqui

app.get("/", (request, response) => {
  return response.status(200).json({ mensagem: "Servidor de Fornecedores online!" });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando com sucesso na porta ${PORT}`);
});