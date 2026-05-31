import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {

  try {

    // GET FORM DATA
    const formData = await req.formData();

    const name = formData.get("name");
    const slug = formData.get("slug");
    const description = formData.get("description");

    const minKarma =
      parseInt(formData.get("minKarma")) || 0;

    // VALIDATION
    if (
      !name ||
      !slug ||
      !description
    ) {

      return NextResponse.json(
        {
          error: "All fields required",
        },
        {
          status: 400,
        }
      );

    }

    // CHECK COMMUNITY EXISTS
    const existingCommunity =
      await prisma.community.findUnique({

        where: {
          slug: slug,
        },

      });

    if (existingCommunity) {

      return NextResponse.json(
        {
          error:
            "Community already exists",
        },
        {
          status: 400,
        }
      );

    }

    // CREATE COMMUNITY
    const community =
      await prisma.community.create({

        data: {
          name,
          slug,
          description,
          minKarma,
        },

      });

    console.log(
      "Community Created:",
      community
    );

    // REDIRECT
    return NextResponse.redirect(
      new URL(`/r/${slug}`, req.url)
    );

  } catch (error) {

    console.log(
      "CREATE COMMUNITY ERROR:",
      error
    );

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