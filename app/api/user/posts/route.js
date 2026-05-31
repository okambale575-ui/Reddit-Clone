import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req) {

  try {

    const { searchParams } =
      new URL(req.url);

    const userId =
      searchParams.get("userId");

    const posts =
      await prisma.post.findMany({

        where: {
          userId: Number(userId),
        },

        orderBy: {
          createdAt: "desc",
        },

      });

    return NextResponse.json({
      posts,
    });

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