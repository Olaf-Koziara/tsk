import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

export const prisma = new PrismaClient();

if (!process.env.ADMIN_TOKEN) {
  throw new Error('ADMIN_TOKEN must be defined in environment variables');
}

export const config = {
  port: process.env.PORT || 3000,
  adminToken: process.env.ADMIN_TOKEN,
};
