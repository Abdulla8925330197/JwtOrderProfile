import express from "express";
import {getProfileFromToken,loginProfile} from "../controllers/profile.controller";
// import {authenticateToken} from "../middeleware/jwtMiddeleware"
// import{getOrdersController}from "../controllers/order.controller";

// const router = express();
// routes/order.routes.ts
import { Router } from "express";
import { getOrdersController } from "../controllers/order.controller";
import { authenticateToken } from "../middeleware/jwtMiddeleware";

const router = Router();
router.get("/auth/token",getProfileFromToken);
router.post("/profile",loginProfile);
router.post("/orders", authenticateToken, getOrdersController);

export default router;
