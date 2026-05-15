import { NextResponse } from "next/server"
import { syncUserToDB } from "@/app/services/userService"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    console.log("Incoming user:", body)

    const user = await syncUserToDB(body)

    console.log("User saved:", user)
    return NextResponse.json(user)

  } catch (error) {
    console.error("SYNC ERROR:", error)
    return NextResponse.json(
      { error: "Sync failed" },
      { status: 500 }
    )
  }
}