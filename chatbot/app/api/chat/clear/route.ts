import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prisma from "@/app/lib/prisma";

export async function POST() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Wipe all memory for this user to simulate a completely fresh chat session
    await prisma.rollingMemory.deleteMany({ where: { userId } });
    await prisma.lookupMemory.deleteMany({ where: { userId } });
    await prisma.ledgerMemory.deleteMany({ where: { userId } });

    console.log(`[Memory] Wiped all memory context for user: ${userId}`);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("[/api/chat/clear] Unhandled error:", error);
    return NextResponse.json(
      { error: `Internal server error: ${error.message}` },
      { status: 500 }
    );
  }
}
