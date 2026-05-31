import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {

try {

const communities =
  await prisma.community.findMany();

return NextResponse.json(
  communities
);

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