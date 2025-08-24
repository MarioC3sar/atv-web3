import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface PessoaData {
  nome: string;
  email: string;
}

class PessoaController {
  // Criar uma pessoa
  async criarPessoa(req: Request, res: Response): Promise<Response> {
    try {
      const { nome, email }: PessoaData = req.body;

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
    } catch (error: any) {
      if (error.code === "P2002") {
        return res.status(400).json({
          error: "Email já está em uso",
        });
      }
      console.error("Erro ao criar pessoa:", error);
      return res.status(500).json({ error: "Erro interno do servidor" });
    }
  }

  // Listar todas as pessoas
  async listarPessoas(req: Request, res: Response): Promise<Response> {
    try {
      const pessoas = await prisma.pessoa.findMany({
        orderBy: {
          id: "asc",
        },
      });

      return res.json(pessoas);
    } catch (error) {
      console.error("Erro ao listar pessoas:", error);
      return res.status(500).json({ error: "Erro interno do servidor" });
    }
  }

  // Buscar pessoa por id
  async buscarPessoaPorId(req: Request, res: Response): Promise<Response> {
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
    } catch (error) {
      console.error("Erro ao buscar pessoa:", error);
      return res.status(500).json({ error: "Erro interno do servidor" });
    }
  }

  // Atualizar pessoa por id
  async atualizarPessoa(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const { nome, email }: Partial<PessoaData> = req.body;

      if (!id || isNaN(Number(id))) {
        return res.status(400).json({ error: "ID inválido" });
      }

      // Verificar se a pessoa existe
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
    } catch (error: any) {
      if (error.code === "P2002") {
        return res.status(400).json({
          error: "Email já está em uso",
        });
      }
      console.error("Erro ao atualizar pessoa:", error);
      return res.status(500).json({ error: "Erro interno do servidor" });
    }
  }

  // Excluir pessoa por id
  async excluirPessoa(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;

      if (!id || isNaN(Number(id))) {
        return res.status(400).json({ error: "ID inválido" });
      }

      // Verificar se a pessoa existe
      const pessoaExistente = await prisma.pessoa.findUnique({
        where: { id: parseInt(id) },
      });

      if (!pessoaExistente) {
        return res.status(404).json({ error: "Pessoa não encontrada" });
      }

      // Verificar se há associações
      const associacoes = await prisma.pessoaPorCarro.findMany({
        where: { pessoaId: parseInt(id) },
      });

      if (associacoes.length > 0) {
        return res.status(400).json({
          error:
            "Não é possível excluir a pessoa. Existem associações com carros.",
        });
      }

      await prisma.pessoa.delete({
        where: {
          id: parseInt(id),
        },
      });

      return res.json({ message: "Pessoa excluída com sucesso" });
    } catch (error) {
      console.error("Erro ao excluir pessoa:", error);
      return res.status(500).json({ error: "Erro interno do servidor" });
    }
  }
}

export default new PessoaController();
