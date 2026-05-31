import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {

  try {

    const formData =
      await req.formData();

    const username =
      formData.get("username");

    const image =
      formData.get("image");

    const bio =
      formData.get("bio");

    // GET USER COOKIE
    const storedUser =
      JSON.parse(
        req.cookies.get("user")?.value || "{}"
      );

    const currentUserId =
      storedUser?.id;

    // LOGIN CHECK
    if (!currentUserId) {

      return NextResponse.json(
        {
          error: "Login required",
        },
        {
          status: 401,
        }
      );

    }

    // UPDATE USER
    const updatedUser =
      await prisma.user.update({

        where: {
          id: currentUserId,
        },

        data: {
          username,
          image,
          bio,
        },

      });

    // RESPONSE
    const response =
      NextResponse.redirect(
        new URL("/profile", req.url)
      );

    // UPDATE COOKIE
    response.cookies.set(
      "user",
      JSON.stringify(updatedUser),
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
        error: "Server Error",
      },
      {
        status: 500,
      }
    );

  }

}