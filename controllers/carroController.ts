import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface CarroData {
  modelo: string;
  marca: string;
  ano: number;
}

class CarroController {
  // Criar um carro
  async criarCarro(req: Request, res: Response): Promise<Response> {
    try {
      const { modelo, marca, ano }: CarroData = req.body;

      if (!modelo || !marca || !ano) {
        return res.status(400).json({
          error: "Modelo, marca e ano são obrigatórios",
        });
      }

      const carro = await prisma.carro.create({
        data: {
          modelo,
          marca,
          ano: parseInt(String(ano)),
        },
      });

      return res.status(201).json(carro);
    } catch (error) {
      console.error("Erro ao criar carro:", error);
      return res.status(500).json({ error: "Erro interno do servidor" });
    }
  }

  // Listar todos os carros
  async listarCarros(req: Request, res: Response): Promise<Response> {
    try {
      const carros = await prisma.carro.findMany({
        orderBy: {
          id: "asc",
        },
      });

      return res.json(carros);
    } catch (error) {
      console.error("Erro ao listar carros:", error);
      return res.status(500).json({ error: "Erro interno do servidor" });
    }
  }

  // Buscar carro por id
  async buscarCarroPorId(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;

      if (!id || isNaN(Number(id))) {
        return res.status(400).json({ error: "ID inválido" });
      }

      const carro = await prisma.carro.findUnique({
        where: {
          id: parseInt(id),
        },
      });

      if (!carro) {
        return res.status(404).json({ error: "Carro não encontrado" });
      }

      return res.json(carro);
    } catch (error) {
      console.error("Erro ao buscar carro:", error);
      return res.status(500).json({ error: "Erro interno do servidor" });
    }
  }

  // Atualizar carro por id
  async atualizarCarro(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const { modelo, marca, ano }: Partial<CarroData> = req.body;

      if (!id || isNaN(Number(id))) {
        return res.status(400).json({ error: "ID inválido" });
      }

      // Verificar se o carro existe
      const carroExistente = await prisma.carro.findUnique({
        where: { id: parseInt(id) },
      });

      if (!carroExistente) {
        return res.status(404).json({ error: "Carro não encontrado" });
      }

      const carro = await prisma.carro.update({
        where: {
          id: parseInt(id),
        },
        data: {
          ...(modelo && { modelo }),
          ...(marca && { marca }),
          ...(ano && { ano: parseInt(String(ano)) }),
        },
      });

      return res.json(carro);
    } catch (error) {
      console.error("Erro ao atualizar carro:", error);
      return res.status(500).json({ error: "Erro interno do servidor" });
    }
  }

  // Excluir carro por id
  async excluirCarro(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;

      if (!id || isNaN(Number(id))) {
        return res.status(400).json({ error: "ID inválido" });
      }

      // Verificar se o carro existe
      const carroExistente = await prisma.carro.findUnique({
        where: { id: parseInt(id) },
      });

      if (!carroExistente) {
        return res.status(404).json({ error: "Carro não encontrado" });
      }

      // Verificar se há associações
      const associacoes = await prisma.pessoaPorCarro.findMany({
        where: { carroId: parseInt(id) },
      });

      if (associacoes.length > 0) {
        return res.status(400).json({
          error:
            "Não é possível excluir o carro. Existem associações com pessoas.",
        });
      }

      await prisma.carro.delete({
        where: {
          id: parseInt(id),
        },
      });

      return res.json({ message: "Carro excluído com sucesso" });
    } catch (error) {
      console.error("Erro ao excluir carro:", error);
      return res.status(500).json({ error: "Erro interno do servidor" });
    }
  }
}

export default new CarroController();
