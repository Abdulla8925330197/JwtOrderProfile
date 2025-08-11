// src/types/express/index.d.ts
import { UserPayload } from "../../interfaces/userPayload"; // define the shape of req.user

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}
