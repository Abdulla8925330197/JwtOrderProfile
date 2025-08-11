import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword1 = await bcrypt.hash('vini123', 10);
  const hashedPassword2 = await bcrypt.hash('tilesh123', 10);

  const user1 = await prisma.profile.create({
    data: {
      name: 'vinith',
      email: 'vinith@gmail.com',
      passwordHash: hashedPassword1,
    },
  });

  const user2 = await prisma.profile.create({
    data: {
      name: 'tilesh',
      email: 'tilesh@gmail.com',
      passwordHash: hashedPassword2,
    },
  });

  const product1 = await prisma.product.create({
    data: {
      name: 'Apple Watch',
      description: 'Smartwatch with fitness tracking',
      price: 499.99,
    },
  });

  const product2 = await prisma.product.create({
    data: {
      name: 'iPhone 14',
      description: 'Apple smartphone',
      price: 999.99,
    },
  });

  await prisma.orders.create({
    data: {
      userId: user1.id,
      productId: product1.id,
      status: 'delivered',
      amount: 499.99,
      startDate:"2024-01-01",
      endDate:"2024-12-31"
    },
  });

  await prisma.orders.create({
    data: {
      userId: user2.id,
      productId: product2.id,
      status: 'pending',
      amount: 999.99,
      startDate:"2024-01-01",
      endDate:"2024-12-31"
    },
  });

  console.log(' Seeding completed.');
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
