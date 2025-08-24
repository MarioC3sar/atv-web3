import express from 'express';
import pessoaController from '../controllers/pessoaController';

const router = express.Router();

// Rotas para CRUD de Pessoa
router.post("/", pessoaController.criarPessoa);
router.get("/", pessoaController.listarPessoas);
router.get("/:id", pessoaController.buscarPessoaPorId);
router.put("/:id", pessoaController.atualizarPessoa);
router.delete("/:id", pessoaController.excluirPessoa);

export default router;
