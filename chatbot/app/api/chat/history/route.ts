import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prisma from "@/app/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get sessionId from query
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get("sessionId");
    if (!sessionId) {
      return NextResponse.json(
        { error: "sessionId query parameter required" },
        { status: 400 }
      );
    }

    // 1. Fetch all sessions for this user
    const sessions = await prisma.chatSession.findMany({
      where: { userId },
      select: { id: true, title: true, createdAt: true, updatedAt: true },
      orderBy: { updatedAt: "desc" },
    });

    // 2. Fetch all rolling memories for this specific session
    const rollingMemories = await prisma.rollingMemory.findMany({
      where: { sessionId },
      select: {
        id: true,
        message: true,
        assistantReply: true,
        emotion: true,
        timestamp: true,
      },
      orderBy: { timestamp: "asc" },
    });

    // 3. Convert RollingMemory records into message array
    const messages = [];
    for (const record of rollingMemories) {
      // User message
      messages.push({
        id: `${record.id}-user`,
        role: "user",
        content: record.message,
        emotion: record.emotion,
        timestamp: record.timestamp,
      });
      // Assistant message (if it exists)
      if (record.assistantReply) {
        messages.push({
          id: `${record.id}-assistant`,
          role: "assistant",
          content: record.assistantReply,
          timestamp: record.timestamp,
        });
      }
    }

    // 4. Fetch user info
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true },
    });

    return NextResponse.json({
      status: "success",
      sessions,
      messages,
      user,
    });
  } catch (error) {
    console.error("[chat/history] Error:", error);
    return NextResponse.json(
      { error: "Internal server error", details: typeof error === 'object' && error && 'message' in error ? (error as any).message : String(error) },
      { status: 500 }
    );
  }
}
