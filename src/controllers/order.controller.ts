// controllers/order.controller.ts
import { Response } from "express";
import { getOrdersWithFilters } from "../services/order.service";
import { OrderFilterDto } from "../dto/orderDto";
import { AuthRequest } from "../middeleware/jwtMiddeleware";

export const getOrdersController = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    const filters: OrderFilterDto = req.body;

    // Validate startDate and endDate if provided
    if (filters.startDate && isNaN(new Date(filters.startDate).getTime())) {
      return res.status(400).json({ message: "Invalid startDate format" });
    }
    if (filters.endDate && isNaN(new Date(filters.endDate).getTime())) {
      return res.status(400).json({ message: "Invalid endDate format" });
    }

    const result = await getOrdersWithFilters(filters, req.userId);

    res.status(200).json(result);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};
