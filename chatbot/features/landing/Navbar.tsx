import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg tracking-tight">
          EMO-REG
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <Link href="#architecture">Architecture</Link>
          <Link href="#privacy">Privacy</Link>
          <Link href="#research">Research</Link>
        </nav>

        <Button size="sm">Launch Demo</Button>
      </div>
    </header>
  )
}
