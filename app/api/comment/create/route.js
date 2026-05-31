import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {

  try {

    // FORM DATA
    const formData =
      await req.formData();

    const text =
      formData.get("text");

    const postId =
      formData.get("postId");

    const parentId =
      formData.get("parentId");

    // LOGGED USER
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

    // EMPTY COMMENT
    if (!text || text.trim() === "") {

      return NextResponse.json(
        {
          error: "Comment empty",
        },
        {
          status: 400,
        }
      );
    }

    // CREATE COMMENT
    await prisma.comment.create({
      data: {
        text,
        postId,
        userId: currentUserId,
        parentId:
          parentId || null,
      },
    });

    // COMMENT KARMA
    await prisma.user.update({
      where: {
        id: currentUserId,
      },
      data: {
        karma: {
          increment: 1,
        },
      },
    });

    // UPDATE COOKIE KARMA
    const updatedUser =
      await prisma.user.findUnique({
        where: {
          id: currentUserId,
        },
      });

    // RESPONSE
    const response =
      NextResponse.redirect(
        req.headers.get("referer")
      );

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