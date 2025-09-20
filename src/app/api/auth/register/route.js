import { NextResponse } from "next/server";
import db from "@/libs/db";

export async function POST(req) {
  const data = await req.json();

  console.log(data);
  const newUser = await db.user.create({
    data,
  });

  return NextResponse.json(newUser);
}
