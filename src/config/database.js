// Instancia unica (singleton) del cliente Prisma.
// Reutilizar la misma instancia evita agotar las conexiones a PostgreSQL.

const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
});

module.exports = prisma;
