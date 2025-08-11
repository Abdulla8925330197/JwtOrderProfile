import { Request, Response } from "express";
import {PrismaClient} from "@prisma/client"
import * as ProfileService from "../services/profile.service";
import { ProfileCreateDto } from "../dto/profileDto";
import jwt from "jsonwebtoken";
const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";
export const createProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const {id, name, email, password } = req.body;

    if (!id||  !name || !email || !password) {
      res.status(400).json({ message: "Name, email, and password are required." });
      return;
    }

    const input: ProfileCreateDto = {id, name, email, password };

    const newProfile = await ProfileService.createProfile(input);

    
    const { passwordHash, ...safeProfile } = newProfile as any;
    res.status(201).json({ message: "Profile created successfully", profile: safeProfile });
  } catch (error) {
    console.error("Error creating profile:", error);
    res.status(500).json({ message: "Failed to create profile", error });
  }
};

export const getAllProfiless = async (req: Request, res: Response): Promise<void> => {
  try {
    const profiles = await ProfileService.getAllProfiles();

    
    const safeProfiles = profiles.map(({ passwordHash, ...rest }) => rest);

    res.status(200).json(safeProfiles);
  } catch (error) {
    console.error("Error fetching profiles:", error);
    res.status(500).json({ message: "Failed to fetch profiles", error });
  }
};


export const loginProfile = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const token = await ProfileService.loginProfileService(email, password);

    res.status(200).json({ message: "Login successful", token });
  } catch (error: any) {
    res.status(401).json({ message: error.message });
  }
};
 
export const getProfileFromToken = async (req: Request, res: Response) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token not provided" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: number };

    const profile = await prisma.profile.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        name: true,
        email: true
      }
    });

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }else{
res.status(200).json(profile)
    }

  } catch (err: any) {
    res.status(403).json({ message: "Invalid token", error: err.message });
  }
};