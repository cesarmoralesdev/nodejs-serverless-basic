import { prisma, closeDb } from "./db.js";

async function main() {
    const user = await prisma.user.upsert({
        where: { email: "ana@ejemplo.com" },
        update: { name: "Ana" },
        create: {
            "email": "ana@ejemplo.com",
            "password": "retert55fff",
            "name": "yyyyysssss",
        },
    });

    console.log("Usuario guardado:", user);

    const users = await prisma.user.findMany({
        orderBy: { id: "asc" },
    });

    console.log("Todos los usuarios:", users);
}

main()
    .catch((error) => {
        console.error("Error en la consulta:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await closeDb();
    });