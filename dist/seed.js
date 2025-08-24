"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function seed() {
    try {
        console.log("🌱 Populando banco de dados...");
        const pessoas = await Promise.all([
            prisma.pessoa.create({
                data: {
                    nome: "João Silva",
                    email: "joao@email.com",
                },
            }),
            prisma.pessoa.create({
                data: {
                    nome: "Maria Santos",
                    email: "maria@email.com",
                },
            }),
            prisma.pessoa.create({
                data: {
                    nome: "Pedro Oliveira",
                    email: "pedro@email.com",
                },
            }),
        ]);
        const carros = await Promise.all([
            prisma.carro.create({
                data: {
                    modelo: "Civic",
                    marca: "Honda",
                    ano: 2022,
                },
            }),
            prisma.carro.create({
                data: {
                    modelo: "Corolla",
                    marca: "Toyota",
                    ano: 2021,
                },
            }),
            prisma.carro.create({
                data: {
                    modelo: "Golf",
                    marca: "Volkswagen",
                    ano: 2023,
                },
            }),
            prisma.carro.create({
                data: {
                    modelo: "Focus",
                    marca: "Ford",
                    ano: 2020,
                },
            }),
        ]);
        await Promise.all([
            prisma.pessoaPorCarro.create({
                data: {
                    pessoaId: pessoas[0].id,
                    carroId: carros[0].id,
                },
            }),
            prisma.pessoaPorCarro.create({
                data: {
                    pessoaId: pessoas[0].id,
                    carroId: carros[1].id,
                },
            }),
            prisma.pessoaPorCarro.create({
                data: {
                    pessoaId: pessoas[1].id,
                    carroId: carros[2].id,
                },
            }),
            prisma.pessoaPorCarro.create({
                data: {
                    pessoaId: pessoas[2].id,
                    carroId: carros[3].id,
                },
            }),
        ]);
        console.log("✅ Banco de dados populado com sucesso!");
        console.log(`📊 Criadas ${pessoas.length} pessoas, ${carros.length} carros e 4 associações`);
    }
    catch (error) {
        console.error("❌ Erro ao popular banco de dados:", error);
    }
    finally {
        await prisma.$disconnect();
    }
}
seed();
//# sourceMappingURL=seed.js.map