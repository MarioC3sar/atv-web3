"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const carroController_1 = __importDefault(require("../controllers/carroController"));
const router = express_1.default.Router();
router.post("/", carroController_1.default.criarCarro);
router.get("/", carroController_1.default.listarCarros);
router.get("/:id", carroController_1.default.buscarCarroPorId);
router.put("/:id", carroController_1.default.atualizarCarro);
router.delete("/:id", carroController_1.default.excluirCarro);
exports.default = router;
//# sourceMappingURL=carroRoutes.js.map