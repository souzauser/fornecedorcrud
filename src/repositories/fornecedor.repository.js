import db from "../config/database.js";

function createFornecedorRepository(novoFornecedor) {
  return new Promise((resolve, reject) => {
    const { cnpj, nome, email } = novoFornecedor;

    db.run(
      `INSERT INTO fornecedor (cnpj, nome, email) VALUES (?, ?, ?)`,
      [cnpj, nome, email],
      function (error) {
        if (error) {
          reject(error);
        } else {
          // Retorna o objeto criado com o ID gerado automaticamente pelo SQLite
          resolve({ id: this.lastID, cnpj, nome, email });
        }
      }
    );
  });
}

function findAllFornecedoresRepository() {
  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM fornecedor`, [], (error, rows) => {
      if (error) {
        reject(error);
      } else {
        resolve(rows); // 'rows' é a lista com todos os fornecedores encontrados
      }
    });
  });
}

function updateFornecedorRepository(id, dadosAtualizados) {
  return new Promise((resolve, reject) => {
    const { cnpj, nome, email } = dadosAtualizados;

    db.run(
      `UPDATE fornecedor SET cnpj = ?, nome = ?, email = ? WHERE id = ?`,
      [cnpj, nome, email, id],
      function (error) {
        if (error) {
          reject(error);
        } else {
          // 'this.changes' devolve quantas linhas foram alteradas no banco
          resolve(this.changes);
        }
      }
    );
  });
}

function deleteFornecedorRepository(id) {
  return new Promise((resolve, reject) => {
    db.run(`DELETE FROM fornecedor WHERE id = ?`, [id], function (error) {
      if (error) {
        reject(error);
      } else {
        // 'this.changes' diz quantas linhas foram deletadas
        resolve(this.changes); 
      }
    });
  });
}

export default {
  createFornecedorRepository,
  findAllFornecedoresRepository,
  updateFornecedorRepository,
  deleteFornecedorRepository,
};