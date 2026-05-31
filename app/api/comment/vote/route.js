import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {

  try {

    const formData =
      await req.formData();

    const commentId =
      formData.get("commentId");

    const value =
      parseInt(
        formData.get("value")
      );

    // COMMENT OWNER
    const commentOwnerId =
      formData.get("userId");

    // LOGGED IN USER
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

    // CHECK EXISTING VOTE
    const existingVote =
      await prisma.commentVote.findFirst({
        where: {
          commentId,
          userId: currentUserId,
        },
      });

    // UPDATE EXISTING VOTE
    if (existingVote) {

      await prisma.commentVote.update({
        where: {
          id: existingVote.id,
        },
        data: {
          value,
        },
      });

    } else {

      // CREATE NEW VOTE
      await prisma.commentVote.create({
        data: {
          value,
          commentId,
          userId: currentUserId,
        },
      });
    }

    // UPDATE KARMA
    if (value === 1) {

      await prisma.user.update({
        where: {
          id: commentOwnerId,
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
          id: commentOwnerId,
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