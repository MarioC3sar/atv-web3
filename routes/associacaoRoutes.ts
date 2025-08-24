import express from 'express';
import associacaoController from '../controllers/associacaoController';

const router = express.Router();

// Rotas para associações
router.post("/", associacaoController.criarAssociacao);
router.get("/", associacaoController.listarAssociacoes);
router.get("/:id", associacaoController.buscarAssociacaoPorId);
router.delete("/:id", associacaoController.excluirAssociacao);

// Rotas para buscar relacionamentos
router.get(
  "/pessoa/:pessoaId/carros",
  associacaoController.buscarCarrosDaPessoa
);
router.get(
  "/carro/:carroId/pessoas",
  associacaoController.buscarPessoasDoCarro
);

export default router;
