import express from 'express';
import carroController from '../controllers/carroController';

const router = express.Router();

// Rotas para CRUD de Carro
router.post("/", carroController.criarCarro);
router.get("/", carroController.listarCarros);
router.get("/:id", carroController.buscarCarroPorId);
router.put("/:id", carroController.atualizarCarro);
router.delete("/:id", carroController.excluirCarro);

export default router;
