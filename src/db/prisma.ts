import { PrismaClient } from "@prisma/client";
import { config } from "@/config";
import { PrismaNeon } from '@prisma/adapter-neon';
import { neonConfig } from '@neondatabase/serverless';
import ws from 'ws';

// Type definitions
declare global {
  var prisma: PrismaClient | undefined
}

neonConfig.webSocketConstructor = ws;
const adapter = new PrismaNeon({ connectionString: config.database_url });
export const prisma = global.prisma || new PrismaClient({ adapter });
