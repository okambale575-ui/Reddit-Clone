import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {

  try {

    const body = await req.json();

    const {
      userId,
      communityId,
    } = body;

    // FIND MEMBERSHIP
    const membership =
      await prisma.communityMember.findFirst({
        where: {
          userId,
          communityId,
        },
      });

    if (!membership) {

      return NextResponse.json(
        {
          error:
            "Not joined",
        },
        {
          status: 400,
        }
      );
    }

    // DELETE MEMBERSHIP
    await prisma.communityMember.delete({
      where: {
        id: membership.id,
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