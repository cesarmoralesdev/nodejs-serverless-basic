import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("Falta DATABASE_URL en las variables de entorno");
}

const pool = new Pool({
    connectionString,
    keepAlive: true,
});

pool.on("error", (err) => {
    console.error("PG Pool error:", err);
});

const adapter = new PrismaPg(pool);

export const prisma = new PrismaClient({ adapter });

export async function closeDb() {
    await prisma.$disconnect();
    await pool.end();
}