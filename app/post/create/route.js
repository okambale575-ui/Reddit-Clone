import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {

try {

const body =
  await req.json();

const {
  title,
  content,
  communityId,
  userId,
} = body;

// CHECK EMPTY
if (
  !title ||
  !content ||
  !communityId ||
  !userId
) {

  return NextResponse.json(
    {
      error: "Fill all fields",
    },
    {
      status: 400,
    }
  );

}

// CREATE POST
const post =
  await prisma.post.create({
    data: {
      title,
      content,
      communityId,
      userId,
      flair,
    },
  });

// INCREASE USER KARMA
await prisma.user.update({
  where: {
    id: userId,
  },
  data: {
    karma: {
      increment: 5,
    },
  },
});

// GET COMMUNITY
const community =
  await prisma.community.findUnique({
    where: {
      id: communityId,
    },
  });

return NextResponse.json({
  success: true,
  post,
  community,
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