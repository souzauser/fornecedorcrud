import { Router } from "express";
import fornecedorController from "../controllers/fornecedor.controller.js";

const fornecedorRouter = Router();

fornecedorRouter.post("/fornecedores", fornecedorController.createFornecedorController);

fornecedorRouter.get("/fornecedores", fornecedorController.findAllFornecedoresController);

fornecedorRouter.put("/fornecedores/:id", fornecedorController.updateFornecedorController);

fornecedorRouter.delete("/fornecedores/:id", fornecedorController.deleteFornecedorController);

export default fornecedorRouter;