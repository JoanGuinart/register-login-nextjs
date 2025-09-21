import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import db from "@/libs/db";

export async function POST(req) {
  try {
    const data = await req.json();

    const userFound = await db.user.findUnique({
      where: {
        email: data.email,
      },
    });

    const userNameFound = await db.user.findUnique({
      where: {
        userName: data.userName,
      },
    });

    if (userNameFound) {
      return NextResponse.json(
        { error: "Username already exists" },
        { status: 400 }
      );
    }

    if (userFound) {
      return NextResponse.json(
        { error: "Email already exists" },
        { status: 400 }
      );
    }

    console.log(data);
    const hashPassword = (data.password = await bcrypt.hash(data.password, 10));

    const newUser = await db.user.create({
      data: {
        userName: data.userName,
        email: data.email,
        password: hashPassword,
      },
    });
    const { password: _, ...user } = newUser;

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
