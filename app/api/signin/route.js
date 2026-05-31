import prisma from "../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {

  try {

    const body = await req.json();

    const {
      email,
      password,
    } = body;

    // FIND USER
    const user =
      await prisma.user.findUnique({
        where: {
          email,
        },
      });

    // USER NOT FOUND
    if (!user) {

      return NextResponse.json(
        {
          error: "User not found",
        },
        {
          status: 404,
        }
      );
    }

    // WRONG PASSWORD
    if (user.password !== password) {

      return NextResponse.json(
        {
          error: "Wrong password",
        },
        {
          status: 401,
        }
      );
    }

    // RESPONSE
    const response =
      NextResponse.json({
        success: true,
        user,
      });

    // SAVE COOKIE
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