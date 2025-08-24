"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config();
const carroRoutes_1 = __importDefault(require("./routes/carroRoutes"));
const pessoaRoutes_1 = __importDefault(require("./routes/pessoaRoutes"));
const associacaoRoutes_1 = __importDefault(require("./routes/associacaoRoutes"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use(express_1.default.static(path_1.default.join(__dirname, "public")));
app.use("/api/carros", carroRoutes_1.default);
app.use("/api/pessoas", pessoaRoutes_1.default);
app.use("/api/associacoes", associacaoRoutes_1.default);
app.get("/api/test", (req, res) => {
    res.json({ message: "API funcionando!" });
});
app.get("/", (req, res) => {
    res.sendFile(path_1.default.join(__dirname, "public", "index.html"));
});
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Algo deu errado!" });
});
app.use("*", (req, res) => {
    res.status(404).json({ error: "Rota não encontrada" });
});
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`Acesse: http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map