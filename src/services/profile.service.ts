import { PrismaClient } from "@prisma/client";
import { generateToken } from "../utils/jwt";
import { ProfileCreateDto } from "../dto/profileDto";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export const createProfile = async (data: ProfileCreateDto) => {
  const {id, name, email, password } = data;

  const passwordHash = await bcrypt.hash(password, 10);

  return prisma.profile.create({
    data: {
      id,
      name,
      email,
      passwordHash
    },
  });
};

export const getAllProfiles = async () => {
  return prisma.profile.findMany();
};
const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

export const loginProfileService = async (email: string, password: string) => {
  const profile = await prisma.profile.findUnique({ where: { email } });

  const isValid = await bcrypt.compare(password, profile?.passwordHash || "");

  if (!profile || !isValid) {
    throw new Error("Invalid email or password");
  }

  const token = generateToken({
    id: profile.id,
    name: profile.name,
    email: profile.email,
  });

  return token;
};

export const getProfileFromTokenService = (token: string) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as {
      id: number;
      name: string;
      email: string;
    };
    return decoded;
  } catch (error: any) {
    throw new Error(error.message);
  }
};
