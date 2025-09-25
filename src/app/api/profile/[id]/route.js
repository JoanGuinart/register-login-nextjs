import prisma from "@/libs/db";

export async function GET(req, context) {
  const params = await context.params; // ✅ await aquí
  const { id } = params;

  try {
    const profile = await prisma.profile.findUnique({
      where: { user_id: id },
    });

    if (!profile) {
      return new Response(JSON.stringify({ error: "Perfil no encontrado" }), {
        status: 404,
      });
    }

    return new Response(JSON.stringify(profile), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Error interno" }), {
      status: 500,
    });
  }
}
