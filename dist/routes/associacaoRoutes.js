"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const associacaoController_1 = __importDefault(require("../controllers/associacaoController"));
const router = express_1.default.Router();
router.post("/", associacaoController_1.default.criarAssociacao);
router.get("/", associacaoController_1.default.listarAssociacoes);
router.get("/:id", associacaoController_1.default.buscarAssociacaoPorId);
router.delete("/:id", associacaoController_1.default.excluirAssociacao);
router.get("/pessoa/:pessoaId/carros", associacaoController_1.default.buscarCarrosDaPessoa);
router.get("/carro/:carroId/pessoas", associacaoController_1.default.buscarPessoasDoCarro);
exports.default = router;
//# sourceMappingURL=associacaoRoutes.js.map