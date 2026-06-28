import fornecedorService from "../service/fornecedor.service.js";

async function createFornecedorController(request, response) {
  const novoFornecedor = request.body;

  try {
    if (Array.isArray(novoFornecedor)) {
      const resultados = [];
      
      for (const fornecedor of novoFornecedor) {
        const fornecedorCriado = await fornecedorService.createFornecedorService(fornecedor);
        resultados.push(fornecedorCriado);
      }
      
      return response.status(201).json(resultados); // 201 = Created
    }

    // 2. Se NÃO for uma lista (for apenas um objeto único {}), roda o padrão:
    const fornecedorCriado = await fornecedorService.createFornecedorService(novoFornecedor);
    return response.status(201).json(fornecedorCriado); // 201 = Created

  } catch (error) {
    // Tratamento de erro caso o CNPJ ou E-mail já existam no banco (Regra UNIQUE)
    if (error.message.includes("UNIQUE")) {
      return response.status(409).json({ erro: "CNPJ ou E-mail já cadastrado." }); // 409 = Conflict
    }
    return response.status(500).json({ erro: error.message }); // 500 = Internal Server Error
  }
}

async function findAllFornecedoresController(request, response) {
  try {
    const fornecedores = await fornecedorService.findAllFornecedoresService();
    return response.status(200).json(fornecedores); // 200 = OK
  } catch (error) {
    return response.status(500).json({ erro: error.message });
  }
}

async function updateFornecedorController(request, response) {
  const { id } = request.params;
  const dadosAtualizados = request.body;

  try {
    const fornecedorAtualizado = await fornecedorService.updateFornecedorService(id, dadosAtualizados);
    return response.status(200).json(fornecedorAtualizado); // 200 = OK
  } catch (error) {
    if (error.message === "Fornecedor não encontrado") {
      return response.status(404).json({ erro: error.message }); // 404 = Not Found
    }
    if (error.message.includes("UNIQUE")) {
      return response.status(409).json({ erro: "Este CNPJ ou E-mail já está em uso por outro fornecedor." }); // 409 = Conflict
    }
    return response.status(500).json({ erro: error.message });
  }
}

async function deleteFornecedorController(request, response) {
  const { id } = request.params;

  try {
    const resultado = await fornecedorService.deleteFornecedorService(id);
    return response.status(200).json(resultado); // 200 = OK
  } catch (error) {
    if (error.message === "Fornecedor não encontrado") {
      return response.status(404).json({ erro: error.message }); // 404 = Not Found
    }
    return response.status(500).json({ erro: error.message });
  }
}

export default {
  createFornecedorController,
  findAllFornecedoresController,
  updateFornecedorController,
  deleteFornecedorController,
};