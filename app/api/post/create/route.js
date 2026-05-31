import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {

  try {

    // FORM DATA
    const formData =
      await req.formData();

    const title =
      formData.get("title");

    const content =
      formData.get("content");

    const image = formData.get("image");
    

    const communityId =
      formData.get("communityId");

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

    // EMPTY TITLE
    if (!title || title.trim() === "") {

      return NextResponse.json(
        {
          error: "Title required",
        },
        {
          status: 400,
        }
      );
    }

    // CHECK COMMUNITY
    const community =
      await prisma.community.findUnique({
        where: {
          id: communityId,
        },
      });

    if (!community) {

      return NextResponse.json(
        {
          error: "Community not found",
        },
        {
          status: 404,
        }
      );
    }

    // KARMA CHECK
    const user =
      await prisma.user.findUnique({
        where: {
          id: currentUserId,
        },
      });

    if (
      user.karma < community.minKarma
    ) {

      return NextResponse.json(
        {
          error:
            "Not enough karma to post",
        },
        {
          status: 403,
        }
      );
    }

    // CREATE POST
    await prisma.post.create({
      data: {
        title,
        content,
        userId: currentUserId,
        communityId,
        image,
      },
    });

    // GIVE KARMA
    await prisma.user.update({
      where: {
        id: currentUserId,
      },
      data: {
        karma: {
          increment: 5,
        },
      },
    });

    // UPDATED USER
    const updatedUser =
      await prisma.user.findUnique({
        where: {
          id: currentUserId,
        },
      });

    // RESPONSE
    const response =
      NextResponse.redirect(
        new URL("/", req.url)
      );

    // UPDATE COOKIE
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