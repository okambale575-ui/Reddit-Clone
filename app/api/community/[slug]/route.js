import prisma from "@/lib/prisma";

export async function GET(req, { params }) {
  const { slug } = params;

  const community = await prisma.community.findUnique({
    where: { slug },
  });

  if (!community) {
    return Response.json(
      { error: "Community not found" },
      { status: 404 }
    );
  }

  return Response.json(community);
}