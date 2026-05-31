import prisma from "../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {

  try {

    // GET FORM DATA
    const formData =
      await req.formData();

    const postId =
      formData.get("postId");

    const value =
      parseInt(
        formData.get("value")
      );

    // CURRENT USER
    const currentUser =
      JSON.parse(
        req.cookies.get("user")?.value || "{}"
      );

    const currentUserId =
      currentUser?.id;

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

    // CHECK EXISTING VOTE
    const existingVote =
      await prisma.vote.findFirst({
        where: {
          postId,
          userId: currentUserId,
        },
      });

    // UPDATE VOTE
    if (existingVote) {

      await prisma.vote.update({
        where: {
          id: existingVote.id,
        },
        data: {
          value,
        },
      });

    } else {

      // CREATE NEW VOTE
      await prisma.vote.create({
        data: {
          value,
          postId,
          userId: currentUserId,
          type:
            value === 1
              ? "UPVOTE"
              : "DOWNVOTE",
        },
      });
    }

    // UPDATE KARMA
    if (value === 1) {

      await prisma.user.update({
        where: {
          id: post.userId,
        },
        data: {
          karma: {
            increment: 1,
          },
        },
      });

    } else {

      await prisma.user.update({
        where: {
          id: post.userId,
        },
        data: {
          karma: {
            decrement: 1,
          },
        },
      });
    }

    return NextResponse.redirect(
      req.headers.get("referer")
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