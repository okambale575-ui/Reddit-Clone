import prisma from "../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {

  try {

    const body = await req.json();

    const {
      username,
      email,
      password,
    } = body;

    // EMPTY FIELD CHECK
    if (
      !username ||
      !email ||
      !password
    ) {

      return NextResponse.json(
        {
          error: "All fields required",
        },
        {
          status: 400,
        }
      );
    }

    // CHECK EXISTING USER
    const existingUser =
      await prisma.user.findFirst({
        where: {
          OR: [
            { email },
            { username },
          ],
        },
      });

    if (existingUser) {

      return NextResponse.json(
        {
          error:
            "Email or username already exists",
        },
        {
          status: 400,
        }
      );
    }

    // CREATE USER
    const user =
      await prisma.user.create({
        data: {
          username,
          email,
          password,
          karma: 0,
        },
      });

    // RESPONSE
    const response =
      NextResponse.json({
        success: true,
        user,
      });

    // SAVE USER COOKIE
    response.cookies.set(
      "user",
      JSON.stringify(user),
      {
        httpOnly: false,
        path: "/",
      }
    );

    return response;

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error: "Server error",
      },
      {
        status: 500,
      }
    );
  }
}