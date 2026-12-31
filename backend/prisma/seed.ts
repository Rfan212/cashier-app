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
  const username = 'admin';
  const password = 'admin123';

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await prisma.users.upsert({
    where: {
      username,
    },
    update: {},
    create: {
      username,
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log('Admin berhasil dibuat:', admin.username);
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
