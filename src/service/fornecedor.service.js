import fornecedorRepository from "../repositories/fornecedor.repository.js";

async function createFornecedorService(novoFornecedor) {
  // Chama o repositório para salvar no banco de dados
  const fornecedorCriado = await fornecedorRepository.createFornecedorRepository(novoFornecedor);
  
  // Retorna o resultado para o controller
  return fornecedorCriado;
}

async function findAllFornecedoresService() {
  const fornecedores = await fornecedorRepository.findAllFornecedoresRepository();
  return fornecedores;
}

async function updateFornecedorService(id, dadosAtualizados) {
  const linhasAfetadas = await fornecedorRepository.updateFornecedorRepository(id, dadosAtualizados);
  
  if (linhasAfetadas === 0) {
    throw new Error("Fornecedor não encontrado");
  }

  return { id, ...dadosAtualizados };
}

async function deleteFornecedorService(id) {
  const linhasAfetadas = await fornecedorRepository.deleteFornecedorRepository(id);
  
  if (linhasAfetadas === 0) {
    throw new Error("Fornecedor não encontrado");
  }
  
  return { mensagem: "Fornecedor deletado com sucesso!" };
}

export default {
  createFornecedorService,
  findAllFornecedoresService,
  updateFornecedorService,
  deleteFornecedorService,
};

