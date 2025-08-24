"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const pessoaController_1 = __importDefault(require("../controllers/pessoaController"));
const router = express_1.default.Router();
router.post("/", pessoaController_1.default.criarPessoa);
router.get("/", pessoaController_1.default.listarPessoas);
router.get("/:id", pessoaController_1.default.buscarPessoaPorId);
router.put("/:id", pessoaController_1.default.atualizarPessoa);
router.delete("/:id", pessoaController_1.default.excluirPessoa);
exports.default = router;
//# sourceMappingURL=pessoaRoutes.js.map