"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class AssociacaoController {
    async criarAssociacao(req, res) {
        try {
            const { pessoaId, carroId } = req.body;
            if (!pessoaId || !carroId) {
                return res.status(400).json({
                    error: "pessoaId e carroId são obrigatórios",
                });
            }
            const pessoa = await prisma.pessoa.findUnique({
                where: { id: parseInt(String(pessoaId)) },
            });
            if (!pessoa) {
                return res.status(404).json({ error: "Pessoa não encontrada" });
            }
            const carro = await prisma.carro.findUnique({
                where: { id: parseInt(String(carroId)) },
            });
            if (!carro) {
                return res.status(404).json({ error: "Carro não encontrado" });
            }
            const associacaoExistente = await prisma.pessoaPorCarro.findFirst({
                where: {
                    pessoaId: parseInt(String(pessoaId)),
                    carroId: parseInt(String(carroId)),
                },
            });
            if (associacaoExistente) {
                return res.status(400).json({
                    error: "Associação já existe entre esta pessoa e este carro",
                });
            }
            const associacao = await prisma.pessoaPorCarro.create({
                data: {
                    pessoaId: parseInt(String(pessoaId)),
                    carroId: parseInt(String(carroId)),
                },
                include: {
                    pessoa: true,
                    carro: true,
                },
            });
            return res.status(201).json(associacao);
        }
        catch (error) {
            console.error("Erro ao criar associação:", error);
            return res.status(500).json({ error: "Erro interno do servidor" });
        }
    }
    async listarAssociacoes(req, res) {
        try {
            const associacoes = await prisma.pessoaPorCarro.findMany({
                include: {
                    pessoa: true,
                    carro: true,
                },
                orderBy: {
                    id: "asc",
                },
            });
            return res.json(associacoes);
        }
        catch (error) {
            console.error("Erro ao listar associações:", error);
            return res.status(500).json({ error: "Erro interno do servidor" });
        }
    }
    async buscarAssociacaoPorId(req, res) {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                return res.status(400).json({ error: "ID inválido" });
            }
            const associacao = await prisma.pessoaPorCarro.findUnique({
                where: {
                    id: parseInt(id),
                },
                include: {
                    pessoa: true,
                    carro: true,
                },
            });
            if (!associacao) {
                return res.status(404).json({ error: "Associação não encontrada" });
            }
            return res.json(associacao);
        }
        catch (error) {
            console.error("Erro ao buscar associação:", error);
            return res.status(500).json({ error: "Erro interno do servidor" });
        }
    }
    async excluirAssociacao(req, res) {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                return res.status(400).json({ error: "ID inválido" });
            }
            const associacaoExistente = await prisma.pessoaPorCarro.findUnique({
                where: { id: parseInt(id) },
            });
            if (!associacaoExistente) {
                return res.status(404).json({ error: "Associação não encontrada" });
            }
            await prisma.pessoaPorCarro.delete({
                where: {
                    id: parseInt(id),
                },
            });
            return res.json({ message: "Associação excluída com sucesso" });
        }
        catch (error) {
            console.error("Erro ao excluir associação:", error);
            return res.status(500).json({ error: "Erro interno do servidor" });
        }
    }
    async buscarCarrosDaPessoa(req, res) {
        try {
            const { pessoaId } = req.params;
            if (!pessoaId || isNaN(Number(pessoaId))) {
                return res.status(400).json({ error: "ID da pessoa inválido" });
            }
            const pessoa = await prisma.pessoa.findUnique({
                where: { id: parseInt(pessoaId) },
                include: {
                    carros: {
                        include: {
                            carro: true,
                        },
                    },
                },
            });
            if (!pessoa) {
                return res.status(404).json({ error: "Pessoa não encontrada" });
            }
            return res.json({
                pessoa: {
                    id: pessoa.id,
                    nome: pessoa.nome,
                    email: pessoa.email,
                },
                carros: pessoa.carros.map((associacao) => associacao.carro),
            });
        }
        catch (error) {
            console.error("Erro ao buscar carros da pessoa:", error);
            return res.status(500).json({ error: "Erro interno do servidor" });
        }
    }
    async buscarPessoasDoCarro(req, res) {
        try {
            const { carroId } = req.params;
            if (!carroId || isNaN(Number(carroId))) {
                return res.status(400).json({ error: "ID do carro inválido" });
            }
            const carro = await prisma.carro.findUnique({
                where: { id: parseInt(carroId) },
                include: {
                    pessoas: {
                        include: {
                            pessoa: true,
                        },
                    },
                },
            });
            if (!carro) {
                return res.status(404).json({ error: "Carro não encontrado" });
            }
            return res.json({
                carro: {
                    id: carro.id,
                    modelo: carro.modelo,
                    marca: carro.marca,
                    ano: carro.ano,
                },
                pessoas: carro.pessoas.map((associacao) => associacao.pessoa),
            });
        }
        catch (error) {
            console.error("Erro ao buscar pessoas do carro:", error);
            return res.status(500).json({ error: "Erro interno do servidor" });
        }
    }
}
exports.default = new AssociacaoController();
//# sourceMappingURL=associacaoController.js.map