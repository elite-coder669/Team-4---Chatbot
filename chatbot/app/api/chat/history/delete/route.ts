import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prisma from "@/app/lib/prisma";

export async function DELETE(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get("sessionId");
    if (!sessionId) {
      return NextResponse.json({ error: "sessionId query parameter required" }, { status: 400 });
    }
    // Only allow deleting sessions owned by the user
    const session = await prisma.chatSession.findUnique({ where: { id: sessionId } });
    if (!session || session.userId !== userId) {
      return NextResponse.json({ error: "Not found or forbidden" }, { status: 404 });
    }
    // Cascade deletes rolling/lookup memories via Prisma schema
    await prisma.chatSession.delete({ where: { id: sessionId } });
    return NextResponse.json({ status: "success" });
  } catch (error) {
    console.error("[chat/history/delete] Error:", error);
    return NextResponse.json({ error: "Internal server error", details: typeof error === 'object' && error && 'message' in error ? (error as any).message : String(error) }, { status: 500 });
  }
}
