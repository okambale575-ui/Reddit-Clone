import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {

  try {

    const formData =
      await req.formData();

    const postId =
      formData.get("postId");

    const title =
      formData.get("title");

    const content =
      formData.get("content");

    const image =
      formData.get("image");

    await prisma.post.update({

      where: {
        id: parseInt(postId),
      },

      data: {
        title,
        content,
        image,
      },

    });

    return NextResponse.redirect(
      new URL("/", req.url)
    );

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