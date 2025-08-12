// services/order.service.ts
import { PrismaClient } from "@prisma/client";
import { OrderFilterDto } from "../dto/orderDto";

const prisma = new PrismaClient();

export const getOrdersWithFilters = async (filters: OrderFilterDto, userId: number) => {
  const {
    offset,
    limit,
    searchText,
    status,
    startDate,
    endDate

  } = filters;

const page = offset||1;
const skip = (page-1)*limit
  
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
      orderBy:{id:"asc"},
    where, 
    skip,
    take:limit,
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
      offset,
      limit,
      totalCount,
      totalPages: Math.ceil(totalCount / limit)
    }
  };
};
