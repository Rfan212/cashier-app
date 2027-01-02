import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import bcrypt from 'bcrypt';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  // Membuat ADMIN
  const adminPassword = 'admin123';
  const hashedAdminPassword = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.users.upsert({
    where: {
      username: 'admin',
    },
    update: {},
    create: {
      username: 'admin',
      password: hashedAdminPassword,
      role: 'ADMIN',
    },
  });

  console.log('Admin berhasil dibuat:', admin.username);

  // Membuat CASHIER
  const cashierPassword = 'kasir123';
  const hashedCashierPassword = await bcrypt.hash(cashierPassword, 10);

  const cashier = await prisma.users.upsert({
    where: {
      username: 'kasir1',
    },
    update: {},
    create: {
      username: 'kasir1',
      password: hashedCashierPassword,
      role: 'CASHIER',
    },
  });

  console.log('Cashier berhasil dibuat:', cashier.username);
}

main()
  .catch((error) => {
    console.error('Seeder gagal:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
