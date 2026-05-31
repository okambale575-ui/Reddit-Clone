import { prisma } from "../../../../../lib/prisma";

export async function POST(req) {
  try {
    const { title, content, communitySlug } = await req.json();

    const community = await prisma.community.findUnique({
      where: { slug: communitySlug },
    });

    if (!community) {
      return Response.json(
        { error: "Community not found" },
        { status: 404 }
      );
    }

    const post = await prisma.post.create({
      data: {
        title,
        content,
        communityId: community.id, // DB still uses ID internally
      },
    });

    return Response.json({ post });
  } catch (err) {
    console.error(err);

    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}