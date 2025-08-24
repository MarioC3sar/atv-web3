#!/bin/bash

echo "🚀 Configurando projeto Prisma ORM..."

echo "📦 Instalando dependências..."
npm install

echo "🔧 Gerando Prisma Client..."
npx prisma generate

echo "✅ Projeto configurado com sucesso!"
echo ""
echo "📝 Próximos passos:"
echo "1. Configure o DATABASE_URL no arquivo .env"
echo "2. Execute: npx prisma migrate dev --name init"
echo "3. Execute: npm start"
echo "4. Acesse: http://localhost:3000"
echo ""
echo "💡 Para abrir o Prisma Studio: npm run db:studio"
