import { prisma } from "./db.js";

export default async function handleUsersRequest(req: Request): Promise<Response> {
    try {
        if (req.method === "GET") {
            const users = await prisma.user.findMany({
                orderBy: { id: "asc" },
            });

            return Response.json({ users }, { status: 200 });
        }

        if (req.method === "POST") {
            const body = (await req.json()) as {
                email?: string;
                name?: string;
                password?: string;
            };

            if (!body.email || !body.password) {
                return Response.json(
                    { error: "Los campos email y password son obligatorios" },
                    { status: 400 }
                );
            }

            const user = await prisma.user.upsert({
                where: { email: body.email },
                update: {
                    ...(body.name !== undefined ? { name: body.name } : {}),
                },
                create: {
                    email: body.email,
                    name: body.name ?? null,
                    password: body.password,
                },
            });

            return Response.json({ user }, { status: 201 });
        }

        return Response.json({ error: "Método no permitido" }, { status: 405 });
    } catch (error) {
        console.error("Error en la consulta:", error);
        return Response.json(
            { error: "Error interno al consultar la base de datos" },
            { status: 500 }
        );
    }
}