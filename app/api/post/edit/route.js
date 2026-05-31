import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {

  try {

    // FORM DATA
    const formData =
      await req.formData();

    const postId =
      parseInt(
        formData.get("postId")
      );

    const title =
      formData.get("title");

    const content =
      formData.get("content");

    const image =
      formData.get("image");

    // GET USER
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

    // GET POST
    const post =
      await prisma.post.findUnique({

        where: {
          id: postId,
        },

      });

    // POST NOT FOUND
    if (!post) {

      return NextResponse.json(
        {
          error: "Post not found",
        },
        {
          status: 404,
        }
      );

    }

    // OWNER CHECK
    if (
      post.userId !== currentUserId
    ) {

      return NextResponse.json(
        {
          error:
            "Not authorized",
        },
        {
          status: 403,
        }
      );

    }

    // UPDATE POST
    await prisma.post.update({

      where: {
        id: postId,
      },

      data: {
        title,
        content,
        image,
      },

    });

    // REDIRECT
    return NextResponse.redirect(
      new URL(
        `/post/${postId}`,
        req.url
      )
    );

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