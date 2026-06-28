import sqlite3 from "sqlite3";

// Cria ou abre o arquivo do banco de dados na raiz do projeto
const db = new sqlite3.Database("./database.db", (error) => {
  if (error) {
    console.error("Erro ao conectar no SQLite:", error.message);
  } else {
    console.log("Conectado com sucesso ao banco de dados SQLite.");
  }
});

// Executa o comando para criar a tabela com os campos exatos da imagem
db.serialize(() => {
  db.run(
    `CREATE TABLE IF NOT EXISTS fornecedor (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      cnpj TEXT NOT NULL UNIQUE,
      nome TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE
    )`,
    (error) => {
      if (error) {
        console.error("Erro ao criar a tabela fornecedor:", error.message);
      } else {
        console.log("Tabela 'fornecedor' verificada/criada com sucesso.");
      }
    }
  );
});

export default db;