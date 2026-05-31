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

    // USER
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

    // FIND POST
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

    // DELETE COMMENTS
    await prisma.comment.deleteMany({

      where: {
        postId: postId,
      },

    });

    // DELETE VOTES
    await prisma.vote.deleteMany({

      where: {
        postId: postId,
      },

    });

    // DELETE POST
    await prisma.post.delete({

      where: {
        id: postId,
      },

    });

    // REDIRECT HOME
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