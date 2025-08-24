"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class PessoaController {
    async criarPessoa(req, res) {
        try {
            const { nome, email } = req.body;
            if (!nome || !email) {
                return res.status(400).json({
                    error: "Nome e email são obrigatórios",
                });
            }
            const pessoa = await prisma.pessoa.create({
                data: {
                    nome,
                    email,
                },
            });
            return res.status(201).json(pessoa);
        }
        catch (error) {
            if (error.code === "P2002") {
                return res.status(400).json({
                    error: "Email já está em uso",
                });
            }
            console.error("Erro ao criar pessoa:", error);
            return res.status(500).json({ error: "Erro interno do servidor" });
        }
    }
    async listarPessoas(req, res) {
        try {
            const pessoas = await prisma.pessoa.findMany({
                orderBy: {
                    id: "asc",
                },
            });
            return res.json(pessoas);
        }
        catch (error) {
            console.error("Erro ao listar pessoas:", error);
            return res.status(500).json({ error: "Erro interno do servidor" });
        }
    }
    async buscarPessoaPorId(req, res) {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                return res.status(400).json({ error: "ID inválido" });
            }
            const pessoa = await prisma.pessoa.findUnique({
                where: {
                    id: parseInt(id),
                },
            });
            if (!pessoa) {
                return res.status(404).json({ error: "Pessoa não encontrada" });
            }
            return res.json(pessoa);
        }
        catch (error) {
            console.error("Erro ao buscar pessoa:", error);
            return res.status(500).json({ error: "Erro interno do servidor" });
        }
    }
    async atualizarPessoa(req, res) {
        try {
            const { id } = req.params;
            const { nome, email } = req.body;
            if (!id || isNaN(Number(id))) {
                return res.status(400).json({ error: "ID inválido" });
            }
            const pessoaExistente = await prisma.pessoa.findUnique({
                where: { id: parseInt(id) },
            });
            if (!pessoaExistente) {
                return res.status(404).json({ error: "Pessoa não encontrada" });
            }
            const pessoa = await prisma.pessoa.update({
                where: {
                    id: parseInt(id),
                },
                data: {
                    ...(nome && { nome }),
                    ...(email && { email }),
                },
            });
            return res.json(pessoa);
        }
        catch (error) {
            if (error.code === "P2002") {
                return res.status(400).json({
                    error: "Email já está em uso",
                });
            }
            console.error("Erro ao atualizar pessoa:", error);
            return res.status(500).json({ error: "Erro interno do servidor" });
        }
    }
    async excluirPessoa(req, res) {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                return res.status(400).json({ error: "ID inválido" });
            }
            const pessoaExistente = await prisma.pessoa.findUnique({
                where: { id: parseInt(id) },
            });
            if (!pessoaExistente) {
                return res.status(404).json({ error: "Pessoa não encontrada" });
            }
            const associacoes = await prisma.pessoaPorCarro.findMany({
                where: { pessoaId: parseInt(id) },
            });
            if (associacoes.length > 0) {
                return res.status(400).json({
                    error: "Não é possível excluir a pessoa. Existem associações com carros.",
                });
            }
            await prisma.pessoa.delete({
                where: {
                    id: parseInt(id),
                },
            });
            return res.json({ message: "Pessoa excluída com sucesso" });
        }
        catch (error) {
            console.error("Erro ao excluir pessoa:", error);
            return res.status(500).json({ error: "Erro interno do servidor" });
        }
    }
}
exports.default = new PessoaController();
//# sourceMappingURL=pessoaController.js.map