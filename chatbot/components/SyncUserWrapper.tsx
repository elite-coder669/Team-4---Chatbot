"use client"

import { useEffect } from "react"
import { useUser } from "@clerk/nextjs"

export function SyncUserWrapper({ children }: { children: React.ReactNode }) {
  const { user, isLoaded } = useUser()

  useEffect(() => {
    if (!isLoaded || !user) return

    const syncUser = async () => {
      try {
        await fetch("/api/users/sync", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            clerkId: user.id,
            email: user.primaryEmailAddress?.emailAddress,
            name: user.fullName,
            image: user.imageUrl,
          }),
        })
      } catch (error) {
        console.error("Failed to sync user")
      }
    }

    syncUser()
  }, [user, isLoaded])

  return <>{children}</>
}