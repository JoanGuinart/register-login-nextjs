import prisma from "@/libs/db";

export async function POST(req) {
  try {
    const { user_id, username, phone } = await req.json();

    const profile = await prisma.profile.create({
      data: { user_id, username, phone },
    });

    return new Response(JSON.stringify(profile), { status: 201 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Error creando perfil" }), {
      status: 500,
    });
  }
}
