// services/order.service.ts
import { PrismaClient } from "@prisma/client";
import { OrderFilterDto } from "../dto/orderDto";

const prisma = new PrismaClient();

export const getOrdersWithFilters = async (filters: OrderFilterDto, userId: number) => {
  const {
    page = 1,
    limit = 5,
    searchText,
    status,
    startDate,
    endDate
  } = filters;

  const skip = (page - 1) * limit;

  
  const where: any = {
    userId,
    ...(status ? { status } : {}),
    ...(startDate && endDate
      ? { createdAt: { gte: new Date(startDate), lte: new Date(endDate) } }
      : {}),
    ...(searchText
      ? {
          product: {
            name: {
              contains: searchText
            }
          }
        }
      : {})
  };

  
  const [orders, totalCount] = await Promise.all([
    prisma.orders.findMany({
      where:{
        id:userId
      },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            description: true,
            price: true,
            
          }
        }
      }
    }),
    prisma.orders.count({ where })
  ]);

  return {
    data: orders,
    pagination: {
      page,
      limit,
      totalCount,
      totalPages: Math.ceil(totalCount / limit)
    }
  };
};
