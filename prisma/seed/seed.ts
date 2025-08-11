import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

enum OrderStatus{
  pending = "pending",
  delivered= "delivered"
}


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

  await prisma.product.createMany({
    data: [
      { name: 'iPhone 14', 
        description: 'Apple smartphone', 
        price: 999.99 
      },
      { name: 'Apple Phone', 
        description: 'Apple smartphone', 
        price: 999.99 
      },
      { name: 'Apple watch', 
        description: 'Apple smart watch', 
        price: 1000.0 
      },
      { name: 'Samsung', 
        description: 'Android Phone',
         price: 1000.0 
        },
      { name: 'Nokia', 
        description: 'Nokia Phone',
         price: 1000.0 
        },
        { name: 'Realme', 
        description: 'Realme Phone',
         price: 100.0 
        },
    ],
  });

  
  const products = await prisma.product.findMany();

  const product1 = products[0];
  const product2 = products[1];
  const product3 = products[2];
  const product4 = products[3];
  const product5 = products[4];

  await prisma.orders.createMany({
    data: [
      {
        userId: user1.id,
        productId: product2.id,
        status: OrderStatus.pending ,
        amount: 999.99,
        createdAt: new Date('2025-08-11T05:40:17.388Z'),
      },
      {
        userId: user1.id,
        productId: product1.id,
        status: OrderStatus.delivered,
        amount: 999.99,
        createdAt: new Date('2025-09-11T05:40:17.388Z'),
      },
      {
        userId: user2.id,
        productId: product1.id,
        status: OrderStatus.delivered,
        amount: 999.99,
        createdAt: new Date('2025-09-11T05:40:17.388Z'),
      },
      {
        userId: user2.id,
        productId: product2.id,
        status: OrderStatus.pending,
        amount: 999.99,
        createdAt: new Date('2025-11-11T05:40:17.388Z'),
      },
      {
        userId: user2.id,
        productId: product3.id,
        status: OrderStatus.delivered,
        amount: 1000.0,
        createdAt: new Date('2025-02-11T05:40:17.388Z'),
      },
      {
        userId: user1.id,
        productId: product3.id,
        status: OrderStatus.delivered,
        amount: 1000.0,
        createdAt: new Date('2025-02-11T05:40:17.388Z'),
      },
      {
        userId: user1.id,
        productId: product4.id,
        status: OrderStatus.delivered,
        amount: 1000.0,
        createdAt: new Date('2025-02-11T05:40:17.388Z'),
      },
      {
        userId: user2.id,
        productId: product4.id,
        status: OrderStatus.delivered,
        amount: 1000.0,
        createdAt: new Date('2025-02-11T05:40:17.388Z'),
      },
       {
        userId: user1.id,
        productId: product5.id,
        status:OrderStatus.delivered ,
        amount: 100.0,
        createdAt: new Date('2025-02-11T05:40:17.388Z'),
      },
      {
        userId: user2.id,
        productId: product5.id,
        status: OrderStatus.delivered,
        amount: 100.0,
        createdAt: new Date('2025-02-11T05:40:17.388Z'),
      }
    ],
  });

  console.log('Seeding completed.');
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    console.error(e?.meta);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
