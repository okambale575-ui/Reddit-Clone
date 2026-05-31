import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {

  try {

    const body = await req.json();

    const {
      userId,
      communityId,
    } = body;

    // CHECK USER
    if (!userId) {

      return NextResponse.json(
        {
          error: "Login required",
        },
        {
          status: 401,
        }
      );
    }

    // CHECK COMMUNITY
    if (!communityId) {

      return NextResponse.json(
        {
          error: "Community missing",
        },
        {
          status: 400,
        }
      );
    }

    // ALREADY JOINED
    const existingMember =
      await prisma.communityMember.findFirst({
        where: {
          userId,
          communityId,
        },
      });

    if (existingMember) {

      return NextResponse.json(
        {
          error:
            "Already joined",
        },
        {
          status: 400,
        }
      );
    }

    // JOIN COMMUNITY
    await prisma.communityMember.create({
      data: {
        userId,
        communityId,
      },
    });

    return NextResponse.json({
      success: true,
    });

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